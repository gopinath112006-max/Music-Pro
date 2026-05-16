const songs = [
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778942906/ENGIRUNTHO_rdwmaf.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778942900/ANNAMALAI_gpqosa.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778942620/ANTHA_VANATHA_xnlgp8.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778942473/ENGAL_VEETIL_ejcty7.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778942469/ANDHI_woxfyi.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778942270/Amma_Enralaikatha_-_TamilWire.com_vef2im.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778942264/ENGAESELLUM_fuxrkj.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778942210/Endhan_Nenjil_-_K.J.Jesudass_S.Janaky_ayruyp.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778942153/En_Jeevan_Paaduthu_-_TamilWire.com_fkq5aq.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778942152/Anbe_Vaa_Arugiley_-_TamilWire.com_k3gxop.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778941706/ALLAPOLLA_vun0ee.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778941539/Devan_Kovil_Deepam_Ondru_cnwanb.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778940372/Aagaya_Vennilave_Tharai_Meethu_brtyen.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778940263/Chinnachiru_Kiliya_-_TamilWire.com_pc0kal.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778940194/Aagaya_Vennila_ya17h5.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778940071/Cinna_Mani_kuyile_ingbah.mp3" },
    { url: "https://res.cloudinary.com/dpcju39bc/video/upload/v1778940066/CHITIUKKU_f6aus5.mp3" }
];

// Enhance song objects with titles extracted from URLs
songs.forEach(song => {
    // Extract filename from URL
    const filename = song.url.split('/').pop();
    // Remove extension and random characters (e.g. _rdwmaf)
    let rawTitle = filename.replace('.mp3', '');
    rawTitle = rawTitle.replace(/_[a-z0-9]+$/, ''); 
    // Replace underscores with spaces and format
    rawTitle = rawTitle.replace(/_/g, ' ').replace(/-/g, ' ');
    
    // Formatting: Capitalize first letter of each word
    const title = rawTitle.toLowerCase().split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ').trim();
    
    song.title = title || "Unknown Track";
    song.artist = "Tamil Hits";
});

const audioPlayer = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause-btn');
const playIcon = document.getElementById('play-icon');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progressContainer = document.getElementById('progress-container');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const volumeBar = document.getElementById('volume-bar');
const volumeContainer = document.getElementById('volume-container');

const npName = document.getElementById('np-name');
const npArtist = document.getElementById('np-artist');

let currentSongIndex = 0;
let isPlaying = false;

// Format time in minutes and seconds
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Load playlist into DOM
function loadPlaylist() {
    const songListEl = document.getElementById('song-list');
    songListEl.innerHTML = '';
    
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.className = 'song-item';
        li.dataset.index = index;
        
        li.innerHTML = `
            <div class="song-index">${index + 1}</div>
            <div class="song-info">
                <div class="song-icon"><i class="fas fa-music"></i></div>
                <div class="song-details">
                    <span class="song-title">${song.title}</span>
                    <span class="song-artist">${song.artist}</span>
                </div>
            </div>
            <div class="song-album">Tamil Hits Collection</div>
            <div class="song-duration">-:--</div>
        `;
        
        li.addEventListener('click', () => {
            loadSong(index);
            playSong();
        });
        
        songListEl.appendChild(li);
    });
}

function loadSong(index) {
    currentSongIndex = index;
    const song = songs[index];
    audioPlayer.src = song.url;
    npName.textContent = song.title;
    npArtist.textContent = song.artist;
    
    // Update active class in list
    document.querySelectorAll('.song-item').forEach((item, i) => {
        if (i === index) {
            item.classList.add('playing');
            // Change index to playing icon
            item.querySelector('.song-index').innerHTML = '<i class="fas fa-volume-up"></i>';
        } else {
            item.classList.remove('playing');
            item.querySelector('.song-index').textContent = i + 1;
        }
    });
}

function playSong() {
    isPlaying = true;
    playIcon.classList.remove('fa-play-circle');
    playIcon.classList.add('fa-pause-circle');
    audioPlayer.play().catch(e => console.error("Error playing audio:", e));
}

function pauseSong() {
    isPlaying = false;
    playIcon.classList.add('fa-play-circle');
    playIcon.classList.remove('fa-pause-circle');
    audioPlayer.pause();
}

// Event Listeners
playPauseBtn.addEventListener('click', () => {
    if (!audioPlayer.src) {
        loadSong(0);
    }
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

prevBtn.addEventListener('click', () => {
    let newIndex = currentSongIndex - 1;
    if (newIndex < 0) newIndex = songs.length - 1;
    loadSong(newIndex);
    playSong();
});

nextBtn.addEventListener('click', () => {
    let newIndex = currentSongIndex + 1;
    if (newIndex >= songs.length) newIndex = 0;
    loadSong(newIndex);
    playSong();
});

audioPlayer.addEventListener('timeupdate', () => {
    const { currentTime, duration } = audioPlayer;
    if (!isNaN(duration)) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
        currentTimeEl.textContent = formatTime(currentTime);
        totalTimeEl.textContent = formatTime(duration);
    }
});

// Update duration once metadata is loaded
audioPlayer.addEventListener('loadedmetadata', () => {
    totalTimeEl.textContent = formatTime(audioPlayer.duration);
});

audioPlayer.addEventListener('ended', () => {
    let newIndex = currentSongIndex + 1;
    if (newIndex >= songs.length) newIndex = 0;
    loadSong(newIndex);
    playSong();
});

progressContainer.addEventListener('click', (e) => {
    if(!audioPlayer.src) return;
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    audioPlayer.currentTime = (clickX / width) * duration;
});

volumeContainer.addEventListener('click', (e) => {
    const width = volumeContainer.clientWidth;
    const clickX = e.offsetX;
    const volume = clickX / width;
    audioPlayer.volume = volume;
    volumeBar.style.width = `${volume * 100}%`;
});

// Initialize
audioPlayer.volume = 0.5;
volumeBar.style.width = '50%';
loadPlaylist();
