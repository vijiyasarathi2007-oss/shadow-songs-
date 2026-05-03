const rawUrls = [
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830906/Aararaari-Raaro-MassTamilan.dev_ztqalz.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830905/Thalapathy_Kacheri_rqhi6n.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830905/Selfie_Pulla_rvumk5.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830903/The-Twins-MassTamilan.fm_etdss2.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830902/Vandha-Edam-MassTamilan.dev_dfxozq.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830894/Arabic-Kuthu---Halamithi-Habibo-MassTamilan.so_pspt3a.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830885/Paalam_ryyeni.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830878/Chella-Magale-MassTamilan.dev_jhyee2.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830878/Aathi_nxqmms.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830874/Jawan-Title-Track-MassTamilan.dev_jkfpfn.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830871/Private-Party-MassTamilan.dev_oqiyjk.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830867/Varun-Intro-MassTamilan.fm_gmfqmw.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830866/Beast-Mode-MassTamilan.so_brer9d.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830859/Enakenna_Yaarum_Illaye_unj2s2.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830859/Bae-MassTamilan.dev_pjyb4v.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830851/Pakkam_Vanthu_ffdo9u.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830840/Jolly-O-Gymkhana-MassTamilan.so_y89ytd.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830822/Raathu-Raasan-MassTamilan.dev_uibhg1.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830823/Hayyoda-MassTamilan.dev_u0j4gx.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830809/Pattasa-MassTamilan.dev_glal7k.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830796/Jalabulajangu-MassTamilan.dev_gypofo.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830795/Naanga-Naalu-Peru-MassTamilan.dev_fwce1x.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830786/Pooja-Hegde-Announcement-Theme-MassTamilan.so_b5ko8v.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830776/Nee_Yaaro_vb1qq9.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830760/Terry-Theme-MassTamilan.fm_hf0rqw.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830759/Daughter-Feels-MassTamilan.fm_xfomlk.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830758/Metro-Train-Fight-MassTamilan.fm_ndspce.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830757/Bad_Eyes_Villain_Theme_kpnq5n.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830753/Mudhal-Naayagan-MassTamilan.dev_xunx70.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830751/Kaththi_Theme_The_Sword_of_Destiny_uobvkq.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830744/Hand-Game-MassTamilan.fm_quglg0.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830737/Climax-Fight-MassTamilan.fm_kbppgv.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830732/Varun-Fights-MassTamilan.fm_o337jg.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830732/Raavana-Mavandaa-MassTamilan.dev_nxr4uc.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830732/The-Family-MassTamilan.fm_et7qon.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830727/Beast-Announcement-Theme-MassTamilan.so_pjikek.mp3",
  "https://res.cloudinary.com/dhlrnv3qt/video/upload/q_auto/f_auto/v1777830723/Doctor-Theme-MassTamilan.fm_hqp4zj.mp3"
];

// Clean up names from URLs to use as titles
const songs = rawUrls.map((url, index) => {
    let filename = url.split('/').pop();
    let name = filename.replace('.mp3', '')
                       .replace(/-MassTamilan\.(dev|fm|so)/g, '')
                       .replace(/_[a-zA-Z0-9]+$/, '')
                       .replace(/-/g, ' ')
                       .replace(/_/g, ' ');
    
    // Capitalize properly
    name = name.replace(/\b\w/g, l => l.toUpperCase());

    // Generate a random gradient color based on the index for the cover
    const colors = ['#1DB954', '#E91429', '#E13300', '#B02897', '#7358FF', '#1E3264', '#509BF5', '#E8115B'];
    const color = colors[index % colors.length];

    return {
        id: index,
        title: name,
        artist: "Various Artists",
        src: url,
        coverColor: color,
        initial: name.charAt(0)
    };
});

const audio = document.getElementById('audio-player');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volume-bar');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const songGrid = document.getElementById('song-grid');

const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');
const currentCover = document.getElementById('current-cover');

let currentSongIndex = 0;
let isPlaying = false;

// Initialize App
function initApp() {
    loadSongsToGrid();
    if (songs.length > 0) {
        loadSong(0);
    }
}

function loadSongsToGrid() {
    songGrid.innerHTML = '';
    songs.forEach((song, index) => {
        const card = document.createElement('div');
        card.classList.add('song-card');
        card.innerHTML = `
            <div class="song-card-img" style="background: linear-gradient(135deg, ${song.coverColor}, #000);">
                <span style="font-size: 60px; font-weight: bold; color: rgba(255,255,255,0.7);">${song.initial}</span>
                <button class="play-hover-btn" aria-label="Play ${song.title}">
                    <i class="fa-solid fa-play"></i>
                </button>
            </div>
            <h4 title="${song.title}">${song.title}</h4>
            <p>${song.artist}</p>
        `;
        
        card.addEventListener('click', () => {
            if (currentSongIndex === index && isPlaying) {
                pauseSong();
            } else {
                loadSong(index);
                playSong();
            }
        });

        // Prevent hover play button from double triggering
        const playHoverBtn = card.querySelector('.play-hover-btn');
        playHoverBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentSongIndex === index && isPlaying) {
                pauseSong();
            } else {
                loadSong(index);
                playSong();
            }
        });

        songGrid.appendChild(card);
    });
}

function loadSong(index) {
    currentSongIndex = index;
    const song = songs[index];
    audio.src = song.src;
    
    currentTitle.textContent = song.title;
    currentTitle.title = song.title; // for hover
    currentArtist.textContent = song.artist;
    
    currentCover.innerHTML = `<span style="font-size: 30px; font-weight: bold; color: rgba(255,255,255,0.8);">${song.initial}</span>`;
    currentCover.style.background = `linear-gradient(135deg, ${song.coverColor}, #000)`;
}

function playSong() {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fa-solid fa-circle-pause"></i>';
    audio.play();
}

function pauseSong() {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fa-solid fa-circle-play"></i>';
    audio.pause();
}

// Event Listeners
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

prevBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) playSong();
});

nextBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) playSong();
});

// Format time in MM:SS
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Update progress bar as song plays
audio.addEventListener('timeupdate', () => {
    const currentTime = audio.currentTime;
    const duration = audio.duration;
    
    if (!isNaN(duration)) {
        progressBar.value = (currentTime / duration) * 100;
        currentTimeEl.textContent = formatTime(currentTime);
        totalTimeEl.textContent = formatTime(duration);
        
        // Update background of range slider
        const progress = progressBar.value;
        progressBar.style.background = `linear-gradient(to right, var(--text-primary) ${progress}%, #535353 ${progress}%)`;
    }
});

// Load metadata to set total time immediately when available
audio.addEventListener('loadedmetadata', () => {
    totalTimeEl.textContent = formatTime(audio.duration);
});

// Seek in song
progressBar.addEventListener('input', () => {
    const duration = audio.duration;
    if (!isNaN(duration)) {
        audio.currentTime = (progressBar.value / 100) * duration;
    }
});

progressBar.addEventListener('change', () => {
    if(isPlaying) audio.play();
});

// Update volume
volumeBar.addEventListener('input', () => {
    audio.volume = volumeBar.value / 100;
    // Update background of volume slider
    const vol = volumeBar.value;
    volumeBar.style.background = `linear-gradient(to right, var(--text-primary) ${vol}%, #535353 ${vol}%)`;
    
    // Update icon
    const volumeIcon = document.getElementById('volume-icon');
    if (audio.volume === 0) {
        volumeIcon.className = 'fa-solid fa-volume-xmark';
    } else if (audio.volume < 0.5) {
        volumeIcon.className = 'fa-solid fa-volume-low';
    } else {
        volumeIcon.className = 'fa-solid fa-volume-high';
    }
});

// Auto-play next song when current one ends
audio.addEventListener('ended', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    playSong();
});

// Start the app
initApp();
