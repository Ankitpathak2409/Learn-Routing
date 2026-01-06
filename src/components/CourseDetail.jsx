import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetail = () => {

    const params = useParams()
  return (
    <div className='flex justify-center items-center h-[80vh]'>
        <h1 className='text-6xl font-bold capitalize'>{params.courseId} Courses Details Page</h1>
    </div>
  )
}

export default CourseDetail