import React, { useEffect, useState } from "react";

function App() {
  const [influencers, setInfluencers] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [liked, setLiked] = useState({});

  // Fetch data
  useEffect(() => {
    fetch("http://localhost:8080/influencers")
      .then(res => res.json())
      .then(data => {
        console.log("API DATA:", data);
        setInfluencers(data);
      })
      .catch(err => console.error(err));
  }, []);

  // Filter (search + category)
  const filtered = influencers.filter((inf) =>
    inf.name?.toLowerCase().includes(search.toLowerCase()) &&
    (category === "" || inf.category === category)
  );

  // Sort (Top influencers by followers)
  const sorted = [...filtered].sort(
    (a, b) => Number(b.followers) - Number(a.followers)
  );

  // Like toggle
  const toggleLike = (id) => {
    setLiked({ ...liked, [id]: !liked[id] });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>✨ Influencer Marketplace</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search influencer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={styles.search}
      >
        <option value="">All Categories</option>
        <option value="Fitness">Fitness</option>
        <option value="Tech">Tech</option>
        <option value="Fashion">Fashion</option>
        <option value="Travel">Travel</option>
        <option value="Food">Food</option>
        <option value="Gaming">Gaming</option>
        <option value="Beauty">Beauty</option>
        <option value="Finance">Finance</option>
        <option value="Lifestyle">Lifestyle</option>
        <option value="Education">Education</option>
      </select>

      {/* Cards */}
      <div style={styles.grid}>
        {sorted.map((inf) => (
          <div key={inf.id} style={styles.card}>

            {/* Like Button */}
            <div style={styles.like} onClick={() => toggleLike(inf.id)}>
              {liked[inf.id] ? "❤️" : "🤍"}
            </div>

            {/* Avatar */}
            <div style={styles.avatar}>
              {inf.name?.charAt(0)}
            </div>

            {/* Name */}
            <h2 style={styles.name}>{inf.name}</h2>

            {/* Bio */}
            <p style={styles.bio}>{inf.bio}</p>

            {/* Info */}
            <div style={styles.info}>
              <span>📂 {inf.category}</span>
              <span>👥 {inf.followers}</span>
              <span>📊 {inf.engagement}%</span>
            </div>

            {/* Button */}
            <button
              style={styles.button}
              onClick={() => alert(`Contacting ${inf.name}`)}
            >
              Hire Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Styles
const styles = {
  container: {
    padding: "40px",
    background: "#f4f6f8",
    minHeight: "100vh"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "32px",
    fontWeight: "bold"
  },
  search: {
    display: "block",
    margin: "10px auto",
    padding: "10px",
    width: "250px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "25px",
    marginTop: "20px"
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
    position: "relative"
  },
  like: {
    position: "absolute",
    top: "10px",
    right: "15px",
    cursor: "pointer",
    fontSize: "20px"
  },
  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background: "#6a1b9a",
    color: "#fff",
    fontSize: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 10px"
  },
  name: {
    margin: "10px 0",
    color: "#222"
  },
  bio: {
    fontSize: "14px",
    color: "#666"
  },
  info: {
    display: "flex",
    justifyContent: "space-around",
    fontSize: "14px",
    margin: "10px 0"
  },
  button: {
    marginTop: "10px",
    padding: "10px",
    width: "100%",
    borderRadius: "8px",
    border: "none",
    background: "#6a1b9a",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold"
  }
};

export default App;