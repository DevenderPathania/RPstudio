import React, { useState } from 'react';
import './Journal.css';

const journalPosts = [
    {
        id: 1,
        title: 'The Art of Natural Light',
        category: 'Technique',
        date: 'January 8, 2026',
        readTime: '5 min read',
        excerpt: 'Exploring how natural light transforms ordinary moments into extraordinary photographs. A deep dive into golden hour photography and shadow play.',
        image: 'https://picsum.photos/800/600?random=2',
        featured: true
    },
    {
        id: 2,
        title: 'Behind the Scenes: Fashion Editorial',
        category: 'Project',
        date: 'January 5, 2026',
        readTime: '8 min read',
        excerpt: 'A look into our recent high-fashion editorial shoot. From concept to final frame, discover the creative process.',
        image: 'https://picsum.photos/800/600?random=3',
        featured: false
    },
    {
        id: 3,
        title: 'Street Photography: Finding Stories',
        category: 'Essay',
        date: 'December 28, 2025',
        readTime: '6 min read',
        excerpt: 'The streets tell stories if you know where to look. Capturing authentic human moments in urban landscapes.',
        image: 'https://picsum.photos/800/600?random=4',
        featured: false
    },
    {
        id: 4,
        title: 'Portraits: Capturing Emotion',
        category: 'Technique',
        date: 'December 20, 2025',
        readTime: '7 min read',
        excerpt: 'The key to powerful portraits lies not in the camera, but in the connection between photographer and subject.',
        image: 'https://picsum.photos/800/600?random=5',
        featured: false
    },
    {
        id: 5,
        title: 'Minimalism in Photography',
        category: 'Essay',
        date: 'December 15, 2025',
        readTime: '4 min read',
        excerpt: 'Less is more. How negative space and simplicity can create the most powerful images.',
        image: 'https://picsum.photos/800/600?random=6',
        featured: false
    },
    {
        id: 6,
        title: 'Gear Review: Our Favorite Lenses',
        category: 'Gear',
        date: 'December 10, 2025',
        readTime: '10 min read',
        excerpt: 'An honest review of the lenses we use daily. From wide-angle to telephoto, what works and why.',
        image: 'https://picsum.photos/800/600?random=7',
        featured: false
    }
];

const categories = ['All', 'Technique', 'Essay', 'Project', 'Gear'];

const Journal = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredPosts = selectedCategory === 'All'
        ? journalPosts
        : journalPosts.filter(post => post.category === selectedCategory);

    const featuredPost = journalPosts.find(post => post.featured);
    const regularPosts = filteredPosts.filter(post => !post.featured);

    return (
        <div className="journal-page">
            <div className="container">
                {/* Header */}
                <header className="journal-header">
                    <h1>Journal</h1>
                    <p>Stories, insights, and photo essays from behind the lens.</p>
                </header>

                {/* Category Filter */}
                <div className="journal-filters">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Featured Post */}
                {selectedCategory === 'All' && featuredPost && (
                    <article className="featured-post">
                        <div className="featured-image">
                            <img src={featuredPost.image} alt={featuredPost.title} />
                            <div className="featured-overlay">
                                <span className="post-category">{featuredPost.category}</span>
                            </div>
                        </div>
                        <div className="featured-content">
                            <h2>{featuredPost.title}</h2>
                            <div className="post-meta">
                                <span>{featuredPost.date}</span>
                                <span>•</span>
                                <span>{featuredPost.readTime}</span>
                            </div>
                            <p>{featuredPost.excerpt}</p>
                            <button className="read-more">Read Full Story →</button>
                        </div>
                    </article>
                )}

                {/* Regular Posts Grid */}
                <div className="journal-grid">
                    {regularPosts.map(post => (
                        <article key={post.id} className="journal-card">
                            <div className="card-image">
                                <img src={post.image} alt={post.title} />
                                <div className="card-overlay">
                                    <span className="post-category">{post.category}</span>
                                </div>
                            </div>
                            <div className="card-content">
                                <h3>{post.title}</h3>
                                <div className="post-meta">
                                    <span>{post.date}</span>
                                    <span>•</span>
                                    <span>{post.readTime}</span>
                                </div>
                                <p>{post.excerpt}</p>
                                <a href="#" className="read-link">Read More →</a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Journal;
