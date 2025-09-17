import webDevImg from '../assets/Images/web-dev.jpeg';
import fullstackImg from '../assets/Images/fullstack.jpg';
import swiftImg from '../assets/Images/swiftui.png';
import reactWebImg from '../assets/Images/react-web.jpg';
import reactNativeImg from '../assets/Images/react-native.png';
import cppFundamentalsImg from '../assets/Images/cpp-fundamentals.jpg';
import cppOopImg from '../assets/Images/cpp-oop.jpg';
import coalImg from '../assets/Images/cpp-oop.jpg';
import computerImg from '../assets/Images/cpp-oop.jpg';

export const courses = [
  {
    id: 1,
    title: "Web Development Basics",
    duration: "1 Month",
    price: 2500,
    details: "HTML5, CSS3, JavaScript fundamentals for modern website creation.",
    image: webDevImg,
    fullDetails: `
      <strong>Course Roadmap:</strong>
      <ul>
        <li>Week 1: HTML5 Basics, Forms, Media Embedding (2 Lectures)</li>
        <li>Week 2: CSS3 Selectors, Box Model, Flexbox, Grid (2 Lectures)</li>
        <li>Week 3: JavaScript Basics, DOM, Events (2 Lectures)</li>
        <li>Week 4: Mini Project (Landing Page), Debugging Tools (2 Lectures)</li>
      </ul>
      <strong>Modules:</strong>
      <ol>
        <li>HTML5 Structure & Tags</li>
        <li>CSS Styling Techniques</li>
        <li>Responsive Design Concepts</li>
        <li>Intro to JavaScript Programming</li>
      </ol>
    `
  },
  {
    id: 2,
    title: "Advanced Full Stack Web Development",
    duration: "3 Months",
    price: 3000,
    details: "Master front-end & back-end with React, Node.js, Express, and MongoDB.",
    image: fullstackImg,
    fullDetails: `
      <strong>Course Roadmap:</strong>
      <ul>
        <li>Weeks 1-4: React, Hooks, State Management (8 Lectures)</li>
        <li>Weeks 5-8: Node.js, Express, MongoDB, API Integration (8 Lectures)</li>
        <li>Weeks 9-12: Authentication, Deployment, Git/GitHub, Final Project (8 Lectures)</li>
      </ul>
      <strong>Modules:</strong>
      <ol>
        <li>React + JSX + Components</li>
        <li>Node.js + Express Fundamentals</li>
        <li>MongoDB + CRUD APIs</li>
        <li>Authentication & Cloud Deployment</li>
      </ol>
    `
  },
  {
    id: 3,
    title: "Swift UI Programming",
    duration: "1 Month",
    price: 2500,
    details: "Build beautiful iOS apps using Swift and SwiftUI.",
    image: swiftImg,
    fullDetails: `
      <strong>Course Roadmap:</strong>
      <ul>
        <li>Week 1: Swift Basics, Variables, Data Types, Operators, Xcode Setup (2 Lectures)</li>
        <li>Week 2: Control Flow, Loops, Functions, Optionals (2 Lectures)</li>
        <li>Week 3: Arrays, Dictionaries, Structs, Navigation in SwiftUI (2 Lectures)</li>
        <li>Week 4: SwiftUI Views, Bindings, Animations, Final Project (2 Lectures)</li>
      </ul>
      <strong>Modules:</strong>
      <ol>
        <li>Swift Basics</li>
        <li>Control Flow</li>
        <li>SwiftUI Views</li>
        <li>Project Deployment</li>
      </ol>
    `
  },
  {
    id: 4,
    title: "React Development for Web",
    duration: "1.5 Months",
    price: 2800,
    details: "From beginner to advanced concepts in React.js.",
    image: reactWebImg,
    fullDetails: `
      <strong>Course Roadmap:</strong>
      <ul>
        <li>Week 1-2: JSX, Components, Props, State (4 Lectures)</li>
        <li>Week 3-4: Hooks, Router, Conditional Rendering (4 Lectures)</li>
        <li>Week 5-6: APIs, Forms, Reusable Architecture (4 Lectures)</li>
      </ul>
      <strong>Modules:</strong>
      <ol>
        <li>React Basics</li>
        <li>Hooks & Routing</li>
        <li>Reusable Architecture</li>
        <li>Project & Deployment</li>
      </ol>
    `
  },
  {
    id: 5,
    title: "React Native App Development",
    duration: "2 Months",
    price: 3000,
    details: "Create mobile apps for iOS & Android using React Native.",
    image: reactNativeImg,
    fullDetails: `
      <strong>Course Roadmap:</strong>
      <ul>
        <li>Weeks 1-2: React Native UI Components (4 Lectures)</li>
        <li>Weeks 3-4: Navigation, Flexbox, Forms (4 Lectures)</li>
        <li>Weeks 5-6: APIs, Animations, Storage (4 Lectures)</li>
        <li>Weeks 7-8: Final App + Deployment (4 Lectures)</li>
      </ul>
      <strong>Modules:</strong>
      <ol>
        <li>React Native Fundamentals</li>
        <li>Cross-Platform UI</li>
        <li>Device Features</li>
        <li>App Store Deployment</li>
      </ol>
    `
  },
  {
    id: 6,
    title: "C++ Programming Fundamentals",
    duration: "1 Month",
    price: 2500,
    details: "Introduction to core programming concepts using C++.",
    image: cppFundamentalsImg,
    fullDetails: `
      <strong>Course Roadmap:</strong>
      <ul>
        <li>Week 1: Variables, Data Types, I/O (2 Lectures)</li>
        <li>Week 2: Conditions, Loops, Operators (2 Lectures)</li>
        <li>Week 3: Functions, Arrays, Strings (2 Lectures)</li>
        <li>Week 4: Mini Project & Logic Building (2 Lectures)</li>
      </ul>
      <strong>Modules:</strong>
      <ol>
        <li>Syntax & Logic</li>
        <li>Loops & Functions</li>
        <li>Data Handling</li>
        <li>Project Practice</li>
      </ol>
    `
  },
  {
    id: 7,
    title: "C++ Programming by OOP",
    duration: "1.5 Months",
    price: 2800,
    details: "Master Object-Oriented Programming in C++.",
    image: cppOopImg,
    fullDetails: `
      <strong>Course Roadmap:</strong>
      <ul>
        <li>Week 1-2: Classes, Objects, Constructors (4 Lectures)</li>
        <li>Week 3-4: Inheritance, Polymorphism (4 Lectures)</li>
        <li>Week 5-6: Abstraction, File Handling, Final Project (4 Lectures)</li>
      </ul>
      <strong>Modules:</strong>
      <ol>
        <li>OOP in C++</li>
        <li>Inheritance & Polymorphism</li>
        <li>File Handling</li>
        <li>Final OOP App</li>
      </ol>
    `
  },
  {
    id: 8,
    title: "Introduction to Computer Science",
    duration: "1 Month",
    price: 2000,
    details: "Fundamentals of computers, algorithms, and software.",
    image: computerImg,
    fullDetails: `
      <strong>Course Roadmap:</strong>
      <ul>
        <li>Week 1: Basics of Computers, Hardware & Software (2 Lectures)</li>
        <li>Week 2: Operating Systems & File Management (2 Lectures)</li>
        <li>Week 3: Algorithms, Logic, and Problem Solving (2 Lectures)</li>
        <li>Week 4: Mini Project & Basic Programming Concepts (2 Lectures)</li>
      </ul>
      <strong>Modules:</strong>
      <ol>
        <li>Computer Hardware & Software</li>
        <li>Operating Systems Basics</li>
        <li>Algorithms & Problem Solving</li>
        <li>Mini Project Practice</li>
      </ol>
    `
  },
  {
    id: 9,
    title: "COAL - Assembly Language Programming",
    duration: "1.5 Months",
    price: 3000,
    details: "Learn basic assembly language (COAL) and low-level programming concepts.",
    image: coalImg,
    fullDetails: `
      <strong>Course Roadmap:</strong>
      <ul>
        <li>Week 1: Introduction to Assembly Language, COAL Syntax (2 Lectures)</li>
        <li>Week 2: Registers, Flags, and Memory Addressing (2 Lectures)</li>
        <li>Week 3: Arithmetic & Logic Instructions, Loops (2 Lectures)</li>
        <li>Week 4: String Instructions, Subroutines, Project (2 Lectures)</li>
        <li>Week 5-6: Advanced Topics, Debugging, Final Assembly Project (4 Lectures)</li>
      </ul>
      <strong>Modules:</strong>
      <ol>
        <li>COAL Syntax & Instructions</li>
        <li>Registers & Memory Management</li>
        <li>Arithmetic, Logic & Loops</li>
        <li>Subroutines & Debugging</li>
        <li>Final Assembly Project</li>
      </ol>
    `
  }
];
