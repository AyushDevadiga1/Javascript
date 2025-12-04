import React from 'react'
import HomePage from './pages/HomePage'
import MainLayout from './layouts/MainLayout';
import JobsPage  from './pages/JobsPage';
import { Route , RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import NotFoundPage from './pages/NotFoundPage';
import JobPage , { jobLoader } from './pages/JobPage';
import AddJobPage from './pages/AddJobPage';

const App = () => {
  //Add new Job
    const addJob = async (newJob) =>{
    const res = await fetch('/api/jobs',{
      method : 'POST',
      headers : {
        'Content-type' : 'application/json'
      },
      body : JSON.stringify(newJob)
    });
    return;
  };

  const deleteJob = async (id) => {
    const res = await fetch(`/api/jobs/${id}`,{
      method : 'DELETE'
    });
    return;
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
    <Route path='/' element = {<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path='/jobs' index element={<JobsPage />} />
      <Route path='/add-job' index element={<AddJobPage addJobSubmit={addJob}/>} />
      <Route path='*' index element={<NotFoundPage />} />
      <Route path='/jobs/:id' index element={<JobPage  deleteJob={deleteJob } />}  loader = {jobLoader} />
    </Route>
    )
  );
  return <RouterProvider router = { router } />
};

export default App

