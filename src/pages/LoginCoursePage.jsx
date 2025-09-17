import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { courses } from '../Js/CourseData.js';
import '../CSS/LoginCoursePage.css';

const LoginCoursePage = () => {
  return (
    <section className="login-courses-section">
      <h2 className="login-courses-heading">Our Professional Courses</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        spaceBetween={30}
        slidesPerView={1}
        centeredSlides={true}
        style={{ paddingLeft: '30px', paddingRight: '30px' }}
      >
        {courses.map(course => (
          <SwiperSlide key={course.id}>
            <div className="login-course-card">
              <img
                src={course.image}
                alt={course.title}
                className="login-course-card-image"
              />
              <h3 className="login-course-card-title">{course.title}</h3>
              <p className="login-course-card-duration"><strong>Duration:</strong> {course.duration}</p>
              <p className="login-course-card-price"><strong>Price:</strong> Rs. {course.price}</p>
              <p className="login-course-card-description">{course.details}</p>
              <Link to={`/dashboard/LoginCoursePage/${course.id}`} className="login-course-card-button">
                View Details & Enroll
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default LoginCoursePage;
