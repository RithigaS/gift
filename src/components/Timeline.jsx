import React, { useState, useEffect } from "react";
import "./Timeline.css";

const Timeline = () => {
  const memories = [
    {
      date: "December 3, 2024",
      title: "First Meal Together",
      description: "First time we ate together ☺️☺️",
      emoji: "🍽️",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
    {
      date: "December 12, 2024",
      title: "First Outing",
      description: "First time we went out...",
      emoji: "🚶‍♂️",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    },
    {
      date: "December 31, 2024",
      title: "Expressing My Interest",
      description:
        "I said my interest - but sad ending 😞😞 Hope for next attempt 🤞🏼",
      emoji: "💭",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    },
    {
      date: "Pongal 2025",
      title: "Pongal Celebration",
      description:
        "I asked him to wear maroon shirt he wore...I wished to take photo with him..I asked him he said wait I will come back but he didn't...I felt very embarrassed but ok..no problem 😊",
      emoji: "🎊",
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    },
    {
      date: "February 7, 2025",
      title: "White Rose",
      description: "He sent white rose 😅",
      emoji: "🌹",
      gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    },
    {
      date: "February 10, 2025",
      title: "Sweet Chocolate",
      description: "I asked for chocolate he gave 😅",
      emoji: "🍫",
      gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
    },
    {
      date: "February 11, 2025",
      title: "Journey Together",
      description: "We came together from Gandhipuram 😂",
      emoji: "🚌",
      gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
    },
    {
      date: "February 14, 2025",
      title: "The Proposal ✨",
      description: "Proposed 🥺💗 Half accepted ❤️",
      emoji: "💝",
      gradient: "linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)",
      special: true,
    },
    {
      date: "February 27, 2025",
      title: "Amenity Time",
      description: "We went to amenity alone and ate maggi sandwich 🥪",
      emoji: "🥪",
      gradient: "linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)",
    },
    {
      date: "March 1, 2025",
      title: "The Fear",
      description:
        "I asked him whether he will leave me after college...He said yes...I said to him not to text, not to think about me for next 2 days...hope he will text..😪😔 but the next day I texted 😞",
      emoji: "😢",
      gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    },
    {
      date: "March 14, 2025",
      title: "First Hand Shake & Holi",
      description:
        "First shake hands 💗💗 Very kushi and first time I celebrated Holi 🎉🎉",
      emoji: "🤝",
      gradient: "linear-gradient(135deg, #ff0844 0%, #ffb199 100%)",
      special: true,
    },
    {
      date: "March 17, 2025",
      title: "Called Me Cute",
      description:
        "First time he told cute 🥰...but after sometime edited...and also said I want to speak with you but I am having work...which made me more kushi 😂😂",
      emoji: "🥰",
      gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
    },
    {
      date: "March 24, 2025",
      title: "First Hand Hold",
      description:
        "Medical centre visit to buy cold medicine...he held my hand for first time..😅😅 which gave some special feel 🥰😂",
      emoji: "👫",
      gradient: "linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)",
    },
    {
      date: "April 16, 2025",
      title: "Bangalore Gift",
      description: "He bought and gave me diary from Bangalore",
      emoji: "📔",
      gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
    },
    {
      date: "April 18, 2025",
      title: "The Confession",
      description:
        "After 45 min of argument he said 'I like u'..☺️☺️ but not 'I love you' 😅 and today I pinched 🤌🏼 him for first time.....😅",
      emoji: "💕",
      gradient: "linear-gradient(135deg, #f77062 0%, #fe5196 100%)",
      special: true,
    },
    {
      date: "April 25, 2025",
      title: "Special Words",
      description:
        "For first time without argument he told 'I like u more among all 3'",
      emoji: "💖",
      gradient: "linear-gradient(135deg, #fa71cd 0%, #c471f5 100%)",
    },
    {
      date: "April 26, 2025",
      title: "His Achievement",
      description:
        "Ravi got 2nd topper prize in overall department. I am very much happy for that... 🏆",
      emoji: "🎓",
      gradient: "linear-gradient(135deg, #ffd89b 0%, #19547b 100%)",
    },
    {
      date: "May 2, 2025",
      title: "Hope for Future",
      description:
        "I am very happy that Ravi said 80% he will ready to take me but 20% depend on family...hope so I will study good and get place 😊😊😉😉",
      emoji: "🙏",
      gradient: "linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)",
    },
    {
      date: "May 7, 2025",
      title: "Realization",
      description:
        "When I saw his pic taking trips at medical centre...my heart beat raised...that time I realized how much I loved him....",
      emoji: "💓",
      gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    },
    {
      date: "May 9, 2025",
      title: "First Hackathon",
      description: "First hackathon we went together and first photo 💕",
      emoji: "💻",
      gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    },
    {
      date: "May 29, 2025",
      title: "Butterfly Moment",
      description:
        "We went to Gandhipuram...for the first time he held my hand while crossing walking. That Butterfly 🦋 moment ❤️ that much happy...I just think I want to go with him for life long like this....",
      emoji: "🦋",
      gradient: "linear-gradient(135deg, #ffeaa7 0%, #fd79a8 100%)",
      special: true,
    },
    {
      date: "June 5, 2025",
      title: "Shared Juice",
      description:
        "I went to parlour for threading...he came...he couldn't finish pomegranate juice, I drank his juice in same straw 🧃",
      emoji: "🧃",
      gradient: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)",
    },
    {
      date: "June 7, 2025",
      title: "My Birthday - He Accepted! 🎆",
      description:
        "My first birthday celebrated with him after proposal. He finally accepted he is in love with me after a long conversation 💖 We went to temple alone, I put that thirneer for him...in bakery he gave me last piece of cake 🍰 Happy day completed.......love u Ravi....",
      emoji: "🎂",
      gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
      special: true,
    },
    {
      date: "August 24, 2025",
      title: "First Movie Together",
      description:
        "We saw a movie 🍿 together - CJ7...this is the first movie we saw",
      emoji: "🎬",
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    },
    {
      date: "August 27, 2025",
      title: "Ganesh Chaturthi",
      description:
        "Ganesh Chaturthi...we went ukkadam alone...while sitting there he was showing his family photo...Even at beginning he feels shy to hold hands..after that when I hold his hands I think I should not leave his hands...",
      emoji: "🕉️",
      gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    },
    {
      date: "August 30, 2025",
      title: "Thalaivan Thalaivi",
      description:
        "Thalaivan Thalaivi movie we saw...he was saying something flirting 🥰🥰 like I am liking u equally to my parents...he was saying how can I leave u if u speak like this...when my love increasing on him day by day...",
      emoji: "🎥",
      gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 },
    );

    const items = document.querySelectorAll(".timeline-item");
    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="timeline-section">
      <div className="timeline-header">
        <h2 className="timeline-title">Our Journey Together</h2>
        <p className="timeline-subtitle">
          Every moment with you is a treasure 💖
        </p>
      </div>

      <div className="timeline-container">
        <div className="timeline-line"></div>

        {memories.map((memory, index) => (
          <div
            key={index}
            className={`timeline-item ${index % 2 === 0 ? "left" : "right"} ${memory.special ? "special" : ""}`}
          >
            <div className="timeline-dot">
              <span className="dot-emoji">{memory.emoji}</span>
            </div>

            <div className="timeline-content">
              <div
                className="timeline-card-header"
                style={{ background: memory.gradient }}
              >
                <div className="card-emoji-large">{memory.emoji}</div>
                <div className="card-sparkles">
                  <span className="sparkle">✨</span>
                  <span className="sparkle">✨</span>
                  <span className="sparkle">✨</span>
                </div>
              </div>

              <div className="timeline-text">
                <div className="timeline-date">{memory.date}</div>
                <h3 className="timeline-event-title">{memory.title}</h3>
                <p className="timeline-description">{memory.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
