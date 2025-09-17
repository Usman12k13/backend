"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { Flipper, Flipped } from "react-flip-toolkit";
import { X } from "lucide-react";

import "../CSS/AnimatedNotification.css"
// Simple className helper
const cn = (...classes) => classes.filter(Boolean).join(" ");

const defaultMessages = [
  "Just completed a task! ✅",
  "New feature deployed 🚀",
  "Check out our latest update 📱",
  "Server responded with 200 OK ✨",
  "Background job finished 🔄",
  "Data synced successfully! 💾",
  "User logged in successfully 👋",
  "Payment processed 💳",
  "Email sent successfully 📧",
  "Backup completed 🛡️",
];

const Avatar = ({ user, showAvatar }) => {
  if (!showAvatar) return null;

  return (
    <div
      className="avatar-glass"
      style={{ backgroundColor: user.color }}
    >
      {user.avatarUrl ? (
        <img
          src={user.avatarUrl}
          alt={`${user.name} avatar`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <span className="text-xs font-bold text-white drop-shadow-sm">
          {user.initials ||
            user.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
        </span>
      )}
    </div>
  );
};

const Notification = ({
  notification,
  showAvatars,
  showTimestamps,
  variant,
  onDismiss,
  onClick,
  allowDismiss,
}) => {
  return (
    <div
      className={cn(
        "notification-item",
        variant,
        notification.fadingOut ? "notification-exit" : "notification-enter"
      )}
      data-priority={notification.priority}
      onClick={onClick}
      style={{ "--animation-duration": "800ms" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
      <Avatar user={notification.user} showAvatar={showAvatars} />

      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm text-foreground/90 truncate">
            {notification.user.name}
          </h3>
          {showTimestamps && notification.timestamp && (
            <span className="text-xs text-muted-foreground/70 font-mono">
              {notification.timestamp}
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground/80 line-clamp-2 leading-relaxed">
          {notification.message}
        </p>
      </div>

      {allowDismiss && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDismiss?.();
          }}
          className="flex-shrink-0 w-5 h-5 text-muted-foreground/50 hover:text-red-500 transition-all duration-200 hover:scale-110 opacity-0 group-hover:opacity-100"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

// Fetch random user
async function fetchRandomUser(apiEndpoint) {
  try {
    const endpoint = apiEndpoint || "https://randomuser.me/api/";
    const res = await fetch(endpoint);
    const data = await res.json();
    const user = data.results[0];

    return {
      avatarUrl: user.picture?.large,
      name: `${user.name.first} ${user.name.last}`,
      color: `hsl(${Math.floor(Math.random() * 360)}, 70%, 80%)`,
    };
  } catch {
    const names = ["John Doe", "Jane Smith", "Alex Johnson"];
    const randomName = names[Math.floor(Math.random() * names.length)];
    return { name: randomName, color: `hsl(${Math.floor(Math.random() * 360)}, 70%, 80%)` };
  }
}

// Random message generator
function getRandomMessage(customMessages) {
  const messages = customMessages || defaultMessages;
  return messages[Math.floor(Math.random() * messages.length)];
}

async function generateNotification(customMessages, userApiEndpoint) {
  const user = await fetchRandomUser(userApiEndpoint);
  return {
    id: crypto.randomUUID(),
    user,
    message: getRandomMessage(customMessages),
    timestamp: new Date().toLocaleTimeString(),
    priority: ["low", "medium", "high"][Math.floor(Math.random() * 3)],
  };
}

const AnimatedNotification = ({
  maxNotifications = 3,
  autoInterval = 1500,
  autoGenerate = true,
  notifications = [],
  customMessages,
  animationDuration = 800,
  position = "top-right",
  width = 320,
  showAvatars = true,
  showTimestamps = true,
  className,
  onNotificationClick,
  onNotificationDismiss,
  allowDismiss = true,
  autoDismissTimeout = 0,
  userApiEndpoint,
  variant = "glass",
}) => {
  const [notes, setNotes] = useState(notifications);
  const timeoutRef = useRef(null);
  const dismissTimeouts = useRef(new Map());

  const dismissNotification = useCallback(
    (id) => {
      setNotes((prev) => {
        const noteToDismiss = prev.find((note) => note.id === id);
        if (!noteToDismiss || noteToDismiss.fadingOut) return prev;

        const updatedNotes = prev.map((note) =>
          note.id === id ? { ...note, fadingOut: true } : note
        );

        setTimeout(() => {
          setNotes((current) => current.filter((note) => note.id !== id));
        }, animationDuration);

        return updatedNotes;
      });
    },
    [animationDuration]
  );

  const addNote = useCallback(async () => {
    if (!autoGenerate) return;
    const newNote = await generateNotification(customMessages, userApiEndpoint);

    setNotes((prev) => {
      let currentNotes = [...prev];
      if (currentNotes.length >= maxNotifications) {
        const oldest = currentNotes[0];
        if (oldest && !oldest.fadingOut) {
          currentNotes = currentNotes.map((note, i) =>
            i === 0 ? { ...note, fadingOut: true } : note
          );
          setTimeout(() => {
            setNotes((current) => current.filter((n) => n.id !== oldest.id));
          }, animationDuration);
        }
      }
      return [...currentNotes, newNote];
    });

    if (autoDismissTimeout > 0) {
      const timeout = setTimeout(() => dismissNotification(newNote.id), autoDismissTimeout);
      dismissTimeouts.current.set(newNote.id, timeout);
    }

    timeoutRef.current = setTimeout(addNote, autoInterval);
  }, [
    autoGenerate,
    customMessages,
    userApiEndpoint,
    maxNotifications,
    autoInterval,
    autoDismissTimeout,
    animationDuration,
    dismissNotification,
  ]);

  useEffect(() => {
    if (autoGenerate) timeoutRef.current = setTimeout(addNote, 1000);
    return () => {
      clearTimeout(timeoutRef.current);
      dismissTimeouts.current.forEach(clearTimeout);
      dismissTimeouts.current.clear();
    };
  }, [addNote, autoGenerate]);

  const getPositionStyles = () => {
    switch (position) {
      case "top-left":
        return "fixed top-6 left-6 z-50";
      case "top-right":
        return "fixed top-6 right-6 z-50";
      case "bottom-left":
        return "fixed bottom-6 left-6 z-50";
      case "bottom-right":
        return "fixed bottom-6 right-6 z-50";
      default:
        return "fixed top-6 right-6 z-50";
    }
  };

  return (
    <div className={cn(getPositionStyles(), className)}>
      <Flipper flipKey={notes.map((n) => n.id).join("")}>
        <div className="flex flex-col gap-4 items-center" style={{ width }}>
          {notes.map((note) => (
            <Flipped key={note.id} flipId={note.id}>
              <div
                className={cn(
                  "notification-item",
                  note.fadingOut ? "notification-exit" : "notification-enter",
                  variant
                )}
                data-priority={note.priority}
                style={{ "--animation-duration": `${animationDuration}ms` }}
              >
                <Notification
                  notification={note}
                  showAvatars={showAvatars}
                  showTimestamps={showTimestamps}
                  variant={variant}
                  allowDismiss={allowDismiss}
                  onClick={() => onNotificationClick?.(note)}
                  onDismiss={() => {
                    onNotificationDismiss?.(note);
                    dismissNotification(note.id);
                  }}
                />
              </div>
            </Flipped>
          ))}
        </div>
      </Flipper>
    </div>
  );
};

export default AnimatedNotification;
