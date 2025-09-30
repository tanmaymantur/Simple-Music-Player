const allSongs = [{
        id: 1,
        name: "Shape of You",
        artist: "Ed Sheeran",
        img: "./images/shape-of-you.jpg",
        genre: "Pop",
        source: './audio/shape_of_you.mp3'
    },
    {
        id: 2,
        name: "All of me",
        artist: "John Legend",
        img: "./images/all-of-me.jpg",
        genre: "Rock",
        source: './audio/all_of_me.mp3'
    },
    {
        id: 3,
        name: "Sugar",
        artist: "Maroon",
        img: "./images/sugar.jpg",
        genre: "Hiphop",
        source: './audio/sugar.mp3'
    },

]


let playLists = {};
let currentSongId;
let currentPlaylist;
const songsListEl = document.getElementById('songs_list');
const albumCoverEL = document.getElementById('album_cover')
const songNameEL = document.getElementById('song_name');
const artistEL = document.getElementById('artist');
const audioSourceEl = document.getElementById('audio_source');
const audioPlayerEl = document.getElementById('audio_player');
const playListContEL = document.getElementById('playlist_cont');
const currPlaylistEL = document.getElementById('current_playlist');
const toggleSwitch = document.getElementById('theme_toggle');
const body = document.body;
let genreFilter = getGenreValue();

if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    toggleSwitch.checked = true; // keep switch ON
}

toggleSwitch.addEventListener("change", () => {
    if (toggleSwitch.checked) {
        body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
});

function renderSongs() {
    songsListEl.innerHTML = ''
    let songsToRender = allSongs;
    if (genreFilter !== 'All') {
        songsToRender = allSongs.filter(songObj => songObj.genre === genreFilter);
    }
    songsToRender.forEach(songObj => {
        const songEL = document.createElement('div');
        songEL.classList.add('chip');
        songEL.textContent = songObj.name;
        songsListEl.appendChild(songEL);
        songEL.addEventListener('click', () => renderCurrentSong(songObj.id))
    })
}

// function selectSongToRender(songName) {
//     currentSongId = songName
// }

function handleGenreChange() {
    genreFilter = getGenreValue();
    renderSongs();
}

function getGenreValue() {
    return document.getElementById('genre_select').value;
}

function renderCurrentSong(id) {
    currentSongId = id;
    const currentSong = allSongs.find(songObj => songObj.id === currentSongId);
    albumCoverEL.src = currentSong.img;
    songNameEL.textContent = currentSong.name;
    artistEL.textContent = currentSong.artist;
    audioSourceEl.src = currentSong.source
    audioPlayerEl.load();
    audioPlayerEl.play();
}

function handlePrevious() {
    if (currentSongId <= 1) {
        currentSongId = allSongs.length;
    } else {
        currentSongId--;
    }
    renderCurrentSong(currentSongId)
}

function handleNext() {
    if (currentSongId >= allSongs.length) {
        currentSongId = 1;
    } else {
        currentSongId++
    }
    renderCurrentSong(currentSongId);
}

function createPlaylist() {
    const playlistValue = document.getElementById('playlist_input').value;
    if (playlistValue) {
        playLists[playlistValue] = [];
        const plaListEL = document.createElement('div');
        plaListEL.classList.add('chip');
        plaListEL.textContent = playlistValue;
        playListContEL.appendChild(plaListEL)

        plaListEL.addEventListener('click', function () {
            currentPlaylist = playlistValue;
            renderCurrentPlaylist();
        })
    }
}

function addToPlaylist() {
    const currentSong = allSongs.find(songObj => songObj.id === currentSongId);
    if (playLists[currentPlaylist]) {
        if (!playLists[currentPlaylist].includes(currentSong.name)) {
            playLists[currentPlaylist].push(currentSong.name)
        }
    }
    console.log(playLists)
    renderCurrentPlaylist();
}

function renderCurrentPlaylist() {
    currPlaylistEL.innerHTML = ''
    if (playLists[currentPlaylist]) {
        playLists[currentPlaylist].forEach(songName => {
            const songEL = document.createElement('div');
            songEL.classList.add('chip');
            songEL.textContent = songName;
            currPlaylistEL.appendChild(songEL)
        })
    }
}

renderSongs();