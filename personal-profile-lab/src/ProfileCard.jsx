import './ProfileCard.css';
import React, { useState } from 'react';

function ProfileCard({ profile }) {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [viewCount, setViewCount] = useState(0);
    const [favoriteHobbies, setFavoriteHobbies] = useState([]);
    const [showContactForm, setShowContactForm] = useState(false);

    // Dark mode toggle
    const toggleTheme = () => {
        setIsDarkMode(prev => !prev);
    };

    // Avatar initials
    const getInitials = (name) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase();
    };

    // Skill alert
    const handleSkillClick = (skill) => {
        alert(`${profile.name} มีความเชี่ยวชาญใน ${skill}!`);
    };

    // View counter
    const handleCardClick = () => {
        setViewCount(prev => prev + 1);
    };

    // Toggle favorite hobbies
    const toggleFavoriteHobby = (hobby) => {
        setFavoriteHobbies(prev =>
            prev.includes(hobby)
                ? prev.filter(h => h !== hobby)
                : [...prev, hobby]
        );
    };

    // Show contact form instead of alert
    const handleContactClick = (e) => {
        e.stopPropagation(); // ป้องกันเพิ่ม view count
        setShowContactForm(true);
    };

    const cardClassName = `profile-card ${isDarkMode ? 'dark-mode' : ''}`;

    return (
        <div className={cardClassName} onClick={handleCardClick}>
            {/* View Count */}
            <div className="view-counter">
                👁️ Views: {viewCount}
            </div>

            {/* ส่วนหัว */}
            <div className="profile-header">
                <button 
                    className="theme-toggle"
                    onClick={(e) => {
                        e.stopPropagation(); // ป้องกันเพิ่ม view count
                        toggleTheme();
                    }}
                >
                    {isDarkMode ? '🌞' : '🌙'}
                </button>

                <div className="profile-avatar">
                    {getInitials(profile.name)}
                </div>
                <h1 className="profile-name">{profile.name}</h1>
                <div className="student-id">{profile.studentId}</div>
            </div>

            {/* ข้อมูลพื้นฐาน */}
            <div className="profile-info">
                <div className="info-item">
                    <div className="info-label">สาขา</div>
                    <div className="info-value">{profile.major}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">ชั้นปี</div>
                    <div className="info-value">{profile.year}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">อายุ</div>
                    <div className="info-value">{profile.age} ปี</div>
                </div>
                <div className="info-item">
                    <div className="info-label">เกรด</div>
                    <div className="info-value">
                        {profile.gpa.toFixed(2)}
                        {profile.gpa >= 3.5 && ' 🌟'}
                    </div>
                </div>
            </div>

            {/* งานอดิเรก */}
            <div className="profile-section">
                <h3>🎯 งานอดิเรก</h3>
                <ul className="hobbies-list">
                    {profile.hobbies.map((hobby, index) => (
                        <li 
                            key={index} 
                            className={`hobby-item ${favoriteHobbies.includes(hobby) ? 'favorite' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleFavoriteHobby(hobby);
                            }}
                        >
                            {hobby} {favoriteHobbies.includes(hobby) && '💖'}
                        </li>
                    ))}
                </ul>
            </div>

            {/* ความสำเร็จ */}
            {profile.achievements && profile.achievements.length > 0 && (
                <div className="profile-section achievements">
                    <h3>🏅 ความสำเร็จ</h3>
                    {profile.achievements.map((achieve, index) => (
                        <div key={index} className="achievement-badge">
                            {achieve}
                        </div>
                    ))}
                </div>
            )}

            {/* ทักษะ */}
            <div className="profile-section">
                <h3>💻 ทักษะ</h3>
                <div className="skills">
                    {profile.skills.map((skill, index) => (
                        <div 
                            key={index} 
                            className="skill-tag"
                            onClick={() => handleSkillClick(skill)}
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </div>

            {/* Social Links */}
            {profile.socialLinks && profile.socialLinks.length > 0 && (
                <div className="profile-section">
                    <h3>🌐 Social Media</h3>
                    <div className="social-links">
                        {profile.socialLinks.map((link, index) => (
                            <a key={index} href={link.url} target="_blank" rel="noopener noreferrer">
                                {link.platform}
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* ปุ่ม Contact */}
            <button 
                className="contact-button"
                onClick={handleContactClick}
            >
                📧 ติดต่อ {profile.name}
            </button>

            {/* Contact Form */}
            {showContactForm && (
                <div className="contact-form">
                    <h3>📬 ส่งข้อความหา {profile.name}</h3>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        alert('ส่งข้อความเรียบร้อยแล้ว!');
                        setShowContactForm(false);
                    }}>
                        <input type="text" placeholder="ชื่อของคุณ" required />
                        <textarea placeholder="ข้อความของคุณ" rows="4" required />
                        <button type="submit">ส่ง</button>
                    </form>
                </div>
            )}
        </div>
    );
}

export default ProfileCard;
