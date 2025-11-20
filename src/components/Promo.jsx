import "../assets/UdemyPromo.css";


export default function UdemyPromo() {
  return (
    <div className="promo-container">
      <div className="promo-text-box">
        <h2>Jump into learning — for less</h2>
        <p>
          If you're new to Udemy, we've got good news: For a limited time, courses
          start at just £259.99 for new learners!
        </p>
        <button>Sign up now</button>
      </div>

      <div className="promo-image">
        <img
          src="/mnt/data/72e375cc-8d0c-4a23-b314-02d385a38aec.png"
          alt="Udemy promo illustration"
        />
      </div>
    </div>
  );
}
