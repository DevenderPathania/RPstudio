import React, { useState } from 'react';
import './Portfolio.css';

const portfolioCategories = [
    {
        id: 'humanity',
        title: 'Humanity',
        subtitle: 'Portraits',
        description: 'Raw, emotive close-ups',
        images: [
            'https://picsum.photos/800/1000?random=10',
            'https://picsum.photos/800/1000?random=11',
            'https://picsum.photos/800/1000?random=12'
        ]
    },
    {
        id: 'environments',
        title: 'Environments',
        subtitle: 'Places',
        description: 'Architectural and street photography',
        images: [
            'https://picsum.photos/800/1000?random=13',
            'https://picsum.photos/800/1000?random=14',
            'https://picsum.photos/800/1000?random=15'
        ]
    },
    {
        id: 'movement',
        title: 'Movement',
        subtitle: 'Fashion',
        description: 'High-concept editorial shots',
        images: [
            'https://picsum.photos/800/1000?random=16',
            'https://picsum.photos/800/1000?random=17',
            'https://picsum.photos/800/1000?random=18'
        ]
    }
];

const Portfolio = () => {
    const [selectedCategory, setSelectedCategory] = useState(null);

    return (
        <div className="portfolio-page">
            <div className="container">
                <header className="portfolio-header">
                    <h1>Selected Works</h1>
                    <p>A collection of moments captured in time.</p>
                </header>

                {/* Category Filter */}
                <div className="portfolio-filters">
                    <button
                        className={`filter-btn ${selectedCategory === null ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(null)}
                    >
                        All
                    </button>
                    {portfolioCategories.map(cat => (
                        <button
                            key={cat.id}
                            className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat.id)}
                        >
                            {cat.title}
                        </button>
                    ))}
                </div>

                {/* Portfolio Grid */}
                <div className="portfolio-masonry">
                    {portfolioCategories
                        .filter(cat => selectedCategory === null || cat.id === selectedCategory)
                        .map((category, catIndex) => (
                            <React.Fragment key={category.id}>
                                {category.images.map((image, imgIndex) => (
                                    <div
                                        key={`${category.id}-${imgIndex}`}
                                        className={`portfolio-card card-${(catIndex * 3 + imgIndex) % 6 + 1}`}
                                    >
                                        <div className="portfolio-image-wrapper">
                                            <img src={image} alt={`${category.title} ${imgIndex + 1}`} />
                                            <div className="portfolio-overlay">
                                                <div className="overlay-content">
                                                    <h3>{category.title}</h3>
                                                    <span className="category-subtitle">{category.subtitle}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </React.Fragment>
                        ))}
                </div>
            </div>
        </div>
    );
};

export default Portfolio;
