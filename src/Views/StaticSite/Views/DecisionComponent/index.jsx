import axios from 'axios';
import React, { lazy, useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { cmsBaseDomain } from '../../../../Constants/appSettings';
import Pagenotfound from '../../Components/404 Error';
import { AllCourses } from '../Courses/Constants/courses';

const BlogAnother = lazy(() => import('../Blogs/Views/Blog'));
const BlogAnotherNew = lazy(() => import('../Blogs/Views/Blog_new'));
const SingleCourse = lazy(() => import('../../Views/Courses/Views/course-name'));

const DescisionComp = () => {
  const [isLoading, setIsLoading] = useState(null);
  const { contentId } = useParams();
  const location = useLocation();

  const getType = async () => {
    try {
      const { data } = await axios.get(`${cmsBaseDomain}/misc/slug/${contentId}`);
      setIsLoading(data?.type);
    } catch {
      setIsLoading(null);
    }
  };

  useEffect(() => {
    getType();
  }, [contentId]);

  // Determine which route is currently active
  const isFromRecommended = location.pathname.startsWith('/recomended-blogs/');
  const isFromBlogs = location.pathname.startsWith('/blogs/');

  return (
    <>
      {isLoading ? (
        isLoading === 'BLOG' ? (
          isFromRecommended ? (
            <BlogAnotherNew />
          ) : isFromBlogs ? (
            <BlogAnother />
          ) : (
            // fallback if URL matches neither (optional)
            <BlogAnother />
          )
        ) : AllCourses.some(item => item.key === contentId) ? (
          <SingleCourse />
        ) : (
          <Pagenotfound />
        )
      ) : (
        <div className='global-loader'>Loading...</div>
      )}
    </>
  );
};

export default DescisionComp;
