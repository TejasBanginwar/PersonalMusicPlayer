// Music Player Application - Neon Synthwave Theme
// Initialize player state
let currentSongIndex = 0;
let isPlaying = false;
let isShuffled = false;
let repeatMode = 'none'; // none, one, all
let recentlyPlayed = [];
let favorites = [];

// DOM Elements
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const seekBar = document.getElementById('seekBar');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeControl = document.getElementById('volumeControl');
const volumePercent = document.getElementById('volumePercent');
const songTitle = document.getElementById('songTitle');
const artistName = document.getElementById('artistName');
const albumArt = document.getElementById('albumArt');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const voiceSearchBtn = document.getElementById('voiceSearchBtn');
const playlistContainer = document.getElementById('playlistContainer');
const recentlyPlayedContainer = document.getElementById('recentlyPlayedContainer');
const favoritesContainer = document.getElementById('favoritesContainer');
const visitorCount = document.getElementById('visitorCount');

// Songs Database
const songs = [
    {
        id: 1,
        title: "Neon Dreams",
        artist: "Synthwave Artist",
        duration: "3:45",
        album: "Retro Future",
        albumArt: "https://picsum.photos/seed/NeonDreams/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        id: 2,
        title: "Midnight Drive",
        artist: "Digital Waves",
        duration: "4:12",
        album: "City Lights",
        albumArt: "https://picsum.photos/seed/MidnightDrive/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: 3,
        title: "Electric Hearts",
        artist: "Cyber Pulse",
        duration: "3:28",
        album: "Digital Love",
        albumArt: "https://picsum.photos/seed/ElectricHearts/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        id: 4,
        title: "Retro Sunset",
        artist: "Vapor Dreams",
        duration: "3:55",
        album: "Miami Nights",
        albumArt: "https://picsum.photos/seed/RetroSunset/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        id: 5,
        title: "Digital Rain",
        artist: "Neon Noir",
        duration: "4:03",
        album: "Cyber City",
        albumArt: "https://picsum.photos/seed/DigitalRain/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
        id: 6,
        title: "Future Memories",
        artist: "Time Machine",
        duration: "3:38",
        album: "Nostalgia",
        albumArt: "https://picsum.photos/seed/FutureMemories/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    },
    {
        id: 7,
        title: "Chrome Dreams",
        artist: "Metal Wave",
        duration: "4:21",
        album: "Steel City",
        albumArt: "https://picsum.photos/seed/ChromeDreams/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    {
        id: 8,
        title: "Laser Highway",
        artist: "Speed Synth",
        duration: "3:17",
        album: "Fast Lane",
        albumArt: "https://picsum.photos/seed/LaserHighway/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    },
    {
        id: 9,
        title: "Virtual Reality",
        artist: "Pixel Perfect",
        duration: "3:52",
        album: "Digital World",
        albumArt: "https://picsum.photos/seed/VirtualReality/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
    },
    {
        id: 10,
        title: "Cosmic Voyage",
        artist: "Space Synth",
        duration: "4:45",
        album: "Stellar Journey",
        albumArt: "https://picsum.photos/seed/CosmicVoyage/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
    },
    {
        id: 11,
        title: "Neon Nights",
        artist: "City Lights",
        duration: "3:33",
        album: "Urban Glow",
        albumArt: "https://picsum.photos/seed/NeonNights/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
    },
    {
        id: 12,
        title: "Data Stream",
        artist: "Binary Code",
        duration: "4:08",
        album: "Digital Flow",
        albumArt: "https://picsum.photos/seed/DataStream/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
    },
    {
        id: 13,
        title: "Hologram Heart",
        artist: "Virtual Love",
        duration: "3:42",
        album: "Synthetic Emotions",
        albumArt: "https://picsum.photos/seed/HologramHeart/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3"
    },
    {
        id: 14,
        title: "Arcade Dreams",
        artist: "8-Bit Hero",
        duration: "3:25",
        album: "Game Over",
        albumArt: "https://picsum.photos/seed/ArcadeDreams/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3"
    },
    {
        id: 15,
        title: "Synth Symphony",
        artist: "Electronic Orchestra",
        duration: "5:12",
        album: "Digital Harmony",
        albumArt: "https://picsum.photos/seed/SynthSymphony/300",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3"
    }
];

// Initialize LocalStorage
function initializeStorage() {
    if (!localStorage.getItem('recentlyPlayed')) {
        localStorage.setItem('recentlyPlayed', JSON.stringify([]));
    }
    if (!localStorage.getItem('favorites')) {
        localStorage.setItem('favorites', JSON.stringify([]));
    }
    if (!localStorage.getItem('visitorCount')) {
        localStorage.setItem('visitorCount', '0');
    }
    
    // Load data from storage
    recentlyPlayed = JSON.parse(localStorage.getItem('recentlyPlayed'));
    favorites = JSON.parse(localStorage.getItem('favorites'));
    
    // Update visitor counter
    let count = parseInt(localStorage.getItem('visitorCount')) + 1;
    localStorage.setItem('visitorCount', count.toString());
    visitorCount.textContent = count.toString().padStart(4, '0');
}

// Format time
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Load song
function loadSong(index) {
    const song = songs[index];
    audioPlayer.src = song.url;
    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    albumArt.src = song.albumArt;
    
    // Update active state in playlist
    updateActiveState();
    
    // Add to recently played
    addToRecentlyPlayed(song);
}

// Update active state in playlist
function updateActiveState() {
    const allItems = document.querySelectorAll('.playlist-item');
    allItems.forEach((item, index) => {
        if (index === currentSongIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Play/Pause functionality
function togglePlayPause() {
    if (isPlaying) {
        audioPlayer.pause();
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    } else {
        audioPlayer.play();
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    }
    isPlaying = !isPlaying;
}

// Next song
function nextSong() {
    if (isShuffled) {
        currentSongIndex = Math.floor(Math.random() * songs.length);
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
    }
    loadSong(currentSongIndex);
    if (isPlaying) audioPlayer.play();
}

// Previous song
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) audioPlayer.play();
}

// Toggle shuffle
function toggleShuffle() {
    isShuffled = !isShuffled;
    shuffleBtn.classList.toggle('active');
}

// Toggle repeat
function toggleRepeat() {
    const modes = ['none', 'one', 'all'];
    const currentIndex = modes.indexOf(repeatMode);
    repeatMode = modes[(currentIndex + 1) % modes.length];
    
    repeatBtn.classList.toggle('active', repeatMode !== 'none');
    
    // Update repeat button appearance based on mode
    if (repeatMode === 'one') {
        repeatBtn.style.color = '#ff00ff';
    } else if (repeatMode === 'all') {
        repeatBtn.style.color = '#00ffff';
    } else {
        repeatBtn.style.color = '';
    }
}

// Update progress bar
function updateProgress() {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        seekBar.value = progress;
        progressFill.style.width = `${progress}%`;
        currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
        durationEl.textContent = formatTime(audioPlayer.duration);
    }
}

// Seek functionality
function seek(e) {
    const seekTime = (e.target.value / 100) * audioPlayer.duration;
    audioPlayer.currentTime = seekTime;
}

// Volume control
function updateVolume(e) {
    const volume = e.target.value / 100;
    audioPlayer.volume = volume;
    volumePercent.textContent = `${e.target.value}%`;
}

// Add to recently played
function addToRecentlyPlayed(song) {
    recentlyPlayed = recentlyPlayed.filter(s => s.id !== song.id);
    recentlyPlayed.unshift(song);
    if (recentlyPlayed.length > 10) {
        recentlyPlayed.pop();
    }
    localStorage.setItem('recentlyPlayed', JSON.stringify(recentlyPlayed));
    updateRecentlyPlayed();
}

// Toggle favorite
function toggleFavorite(songId) {
    const song = songs.find(s => s.id === songId);
    const index = favorites.findIndex(s => s.id === songId);
    
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(song);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavorites();
    renderPlaylist();
}

// Render playlist
function renderPlaylist(songsToRender = songs) {
    playlistContainer.innerHTML = '';
    
    songsToRender.forEach((song, index) => {
        const isFavorite = favorites.some(f => f.id === song.id);
        const playlistItem = document.createElement('div');
        playlistItem.className = 'playlist-item';
        if (songs.indexOf(song) === currentSongIndex) {
            playlistItem.classList.add('active');
        }
        
        playlistItem.innerHTML = `
            <img src="${song.albumArt}" alt="${song.title}">
            <div class="playlist-item-info">
                <div class="playlist-item-title">${song.title}</div>
                <div class="playlist-item-artist">${song.artist}</div>
            </div>
            <div class="playlist-item-duration">${song.duration}</div>
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${song.id}">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
        `;
        
        playlistItem.addEventListener('click', (e) => {
            if (!e.target.closest('.favorite-btn')) {
                currentSongIndex = songs.indexOf(song);
                loadSong(currentSongIndex);
                togglePlayPause();
            }
        });
        
        playlistContainer.appendChild(playlistItem);
    });
    
    // Add favorite button listeners
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(parseInt(btn.dataset.id));
        });
    });
}

// Update recently played tab
function updateRecentlyPlayed() {
    if (recentlyPlayed.length === 0) {
        recentlyPlayedContainer.innerHTML = '<p class="empty-message">No recently played songs</p>';
        return;
    }
    
    recentlyPlayedContainer.innerHTML = '';
    recentlyPlayed.forEach(song => {
        const isFavorite = favorites.some(f => f.id === song.id);
        const playlistItem = document.createElement('div');
        playlistItem.className = 'playlist-item';
        
        playlistItem.innerHTML = `
            <img src="${song.albumArt}" alt="${song.title}">
            <div class="playlist-item-info">
                <div class="playlist-item-title">${song.title}</div>
                <div class="playlist-item-artist">${song.artist}</div>
            </div>
            <div class="playlist-item-duration">${song.duration}</div>
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${song.id}">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
        `;
        
        playlistItem.addEventListener('click', (e) => {
            if (!e.target.closest('.favorite-btn')) {
                const index = songs.findIndex(s => s.id === song.id);
                currentSongIndex = index;
                loadSong(currentSongIndex);
                togglePlayPause();
            }
        });
        
        recentlyPlayedContainer.appendChild(playlistItem);
    });
}

// Update favorites tab
function updateFavorites() {
    if (favorites.length === 0) {
        favoritesContainer.innerHTML = '<p class="empty-message">No favorite songs yet</p>';
        return;
    }
    
    favoritesContainer.innerHTML = '';
    favorites.forEach(song => {
        const playlistItem = document.createElement('div');
        playlistItem.className = 'playlist-item';
        
        playlistItem.innerHTML = `
            <img src="${song.albumArt}" alt="${song.title}">
            <div class="playlist-item-info">
                <div class="playlist-item-title">${song.title}</div>
                <div class="playlist-item-artist">${song.artist}</div>
            </div>
            <div class="playlist-item-duration">${song.duration}</div>
            <button class="favorite-btn active" data-id="${song.id}">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
        `;
        
        playlistItem.addEventListener('click', (e) => {
            if (!e.target.closest('.favorite-btn')) {
                const index = songs.findIndex(s => s.id === song.id);
                currentSongIndex = index;
                loadSong(currentSongIndex);
                togglePlayPause();
            }
        });
        
        favoritesContainer.appendChild(playlistItem);
    });
}

// Search functionality
function searchSongs() {
    const query = searchInput.value.toLowerCase();
    const filteredSongs = songs.filter(song => 
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query) ||
        song.album.toLowerCase().includes(query)
    );
    renderPlaylist(filteredSongs);
}

// Voice search functionality
function startVoiceSearch() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert('Voice search is not supported in your browser.');
        return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    
    voiceSearchBtn.classList.add('recording');
    
    recognition.start();
    
    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        searchInput.value = transcript;
        searchSongs();
        voiceSearchBtn.classList.remove('recording');
    };
    
    recognition.onerror = function(event) {
        console.error('Voice search error:', event.error);
        voiceSearchBtn.classList.remove('recording');
    };
    
    recognition.onend = function() {
        voiceSearchBtn.classList.remove('recording');
    };
}

// Tab switching
function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        }
    });
    
    // Update tab content
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');
}

// Event Listeners
playPauseBtn.addEventListener('click', togglePlayPause);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);
shuffleBtn.addEventListener('click', toggleShuffle);
repeatBtn.addEventListener('click', toggleRepeat);
seekBar.addEventListener('input', seek);
volumeControl.addEventListener('input', updateVolume);
audioPlayer.addEventListener('timeupdate', updateProgress);
audioPlayer.addEventListener('ended', () => {
    if (repeatMode === 'one') {
        audioPlayer.currentTime = 0;
        audioPlayer.play();
    } else if (repeatMode === 'all' || isShuffled) {
        nextSong();
    } else if (currentSongIndex < songs.length - 1) {
        nextSong();
    } else {
        isPlaying = false;
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }
});

searchInput.addEventListener('input', searchSongs);
searchBtn.addEventListener('click', searchSongs);
voiceSearchBtn.addEventListener('click', startVoiceSearch);

// Tab event listeners
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        switchTab(btn.dataset.tab);
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeStorage();
    loadSong(0);
    renderPlaylist();
    updateRecentlyPlayed();
    updateFavorites();
    
    // Set initial volume
    audioPlayer.volume = 0.7;
    volumeControl.value = 70;
    volumePercent.textContent = '70%';
});