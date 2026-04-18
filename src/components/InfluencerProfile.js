import { useEffect, useState } from "react";
import axios from "axios";

function InfluencerProfile() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8080/influencer/1")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!data) return <h3>Loading...</h3>;

  return (
    <div style={{border:"1px solid black", padding:"20px", width:"300px"}}>
      <h2>{data.name}</h2>
      <p><b>Bio:</b> {data.bio}</p>
      <p><b>Category:</b> {data.category}</p>
      <p><b>Followers:</b> {data.followers}</p>
      <p><b>Engagement:</b> {data.engagement}%</p>
      <p><b>Social:</b> {data.socialLinks}</p>

      <button>Hire / Contact</button>
    </div>
  );
}

export default InfluencerProfile;