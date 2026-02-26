// Initialize HLS.js player
const video = document.getElementById('video-player');
const channelList = document.getElementById('channel-list');

// Sample channel list (you can replace this with actual channels later)
const channels = [
    { name: 'Channel 1 (Sample)', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' },
    { name: 'Channel 2 (Sample)', url: 'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8' }
];

let hls;

function loadChannel(url) {
    if (Hls.isSupported()) {
        if (hls) {
            hls.destroy();
        }
        hls = new Hls();
        hls.loadSource(url);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, function () {
            video.play();
        });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        // For Safari support
        video.src = url;
        video.addEventListener('loadedmetadata', function () {
            video.play();
        });
    }
}

// Populate channel list
channels.forEach((channel, index) => {
    const li = document.createElement('li');
    li.textContent = channel.name;
    li.style.cursor = 'pointer';
    li.style.padding = '10px';
    li.style.margin = '5px 0';
    li.style.background = 'rgba(255, 255, 255, 0.1)';
    li.style.borderRadius = '5px';
    li.style.color = '#fff';
    li.transition = 'background 0.3s';
    
    li.addEventListener('mouseover', () => {
        li.style.background = 'rgba(255, 255, 255, 0.2)';
    });
    li.addEventListener('mouseout', () => {
        li.style.background = 'rgba(255, 255, 255, 0.1)';
    });

    li.addEventListener('click', () => {
        // Highlight active channel
        Array.from(channelList.children).forEach(child => {
            child.style.background = 'rgba(255, 255, 255, 0.1)';
            child.style.fontWeight = 'normal';
        });
        li.style.background = 'rgba(255, 255, 255, 0.3)';
        li.style.fontWeight = 'bold';
        
        loadChannel(channel.url);
    });
    channelList.appendChild(li);

    // Load first channel by default
    if (index === 0) {
        li.click();
    }
});
