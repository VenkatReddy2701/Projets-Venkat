import React from 'react'

const Sidebar = () => {
  return (
    <div className='sidebar bg-light col-md-3 col-lg-3  '>
      <div className=' ' style={{position:'sticky',top:'0', height:'100vh',overflow:'auto'}}>
    <aside className=" p-4">
      <h2 className="mb-4">Filter Jobs</h2>
      {/* Job Type */}
      <div className="mb-5 my-3">
        <h3 className="font-medium mb-2">Job Type</h3>
        <div className="">
          <label className="block "><input type="checkbox" /> Full-Time</label>
          <label className="block mx-2 mt-2"><input type="checkbox" /> Part-Time</label>
          <label className="block"><input type="checkbox" /> Internship</label>
          <label className="block mx-2 mt-2"><input type="checkbox" /> Contract</label>
        </div>
      </div>

      {/* Location */}
      <div className="mb-5 my-5">
        <h3 className="font-medium mb-2">Location</h3>
        <input
          type="text"
          placeholder="Enter city or remote"
          className="w-full border rounded px-2 py-1"
        />
      </div>

      {/* Salary Range */}
      <div className="mb-6">
        <h3 className="font-medium">Salary Range</h3>
        <div className="flex items-center gap-2 mb-4">
          <input type="number" placeholder="Min" className=" border px-2 py-2 rounded mb-2" />
          <input type="number" placeholder="Max" className=" border px-2 py-2 rounded" />
        </div>
      </div>

      {/* Experience Level */}
      <div className="py-4">
        <h3 className="font-medium mb-2 ">Experience Level</h3>
        <div className="space-y-1">
          <label className="block"><input type="checkbox" /> Entry</label>
          <label className="block mx-3"><input type="checkbox" /> Mid</label>
          <label className="block"><input type="checkbox" /> Senior</label>
        </div>
      </div>

      {/* Industry */}
      <div className="my-4">
        <h3 className="font-medium mb-2">Industry</h3>
        <select className="w-full border rounded px-2 py-1">
          <option value="">All Industries</option>
          <option value="tech">Tech</option>
          <option value="finance">Finance</option>
          <option value="health">Healthcare</option>
          <option value="education">Education</option>
        </select>
      </div>

      <button className="btn btn-primary py-2 ">
        Apply Filters
      </button>
    </aside>
      </div>
    </div>
  )
}

export default Sidebar
