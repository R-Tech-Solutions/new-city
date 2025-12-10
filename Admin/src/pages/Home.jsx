import React, { useState, useEffect } from "react";
import ProjectStatic from "../components/ProjectStatic";
import RecentOrder from '../components/RecentOrder'
import KeyMetrics from '../components/KeyMetrics'
import NewUser from '../components/NewUser'

const Home = () => {
  const [totalApprovedAmount, setTotalApprovedAmount] = useState(0);

  useEffect(() => {
    // Static demo data for approved bookings total
    const demoApprovedTotal = 2850; // Sum of approved bookings from demo data
    
    setTotalApprovedAmount(demoApprovedTotal);
  }, []);

  return (
    <div className="p-5 mt-5">
      <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-4">
        <div className="h-full"><ProjectStatic totalAmount={totalApprovedAmount} /></div>
        <div className="h-full"><KeyMetrics /></div>
      </div>
      <div className="h-full mt-4">
        <RecentOrder />
        <NewUser />
      </div>
    </div>
  )
}

export default Home