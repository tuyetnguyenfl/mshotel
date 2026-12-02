
import { Room, RoomEvent, Track } from 'livekit-client';

const statusElement = document.getElementById('status');

const startButton = document.getElementById('startBroadcast');
const stopButton = document.getElementById('stopBroadcast');
const joinButton = document.getElementById('joinViewer');
const leaveButton = document.getElementById('leaveViewer');

const localVideo = document.getElementById('localVideo');
const remoteVideos = document.getElementById('remoteVideos');

const ROOM_NAME = 'beyondme-issue1-test';

let publisherRoom = null;
let viewerRoom = null;
let localCameraTrack = null;
let localMicrophoneTrack = null;
let publisherSessionId = null;
let viewerSessionId = null;

function setStatus(message) {
  statusElement.textContent = message;
}

async function requestToken(role) {
  const response = await fetch('/api/admin/livekit/test-token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'same-origin',
    body: JSON.stringify({ role })
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.error || `Token request failed: ${response.status}`);
  }

  if (data.roomName !== ROOM_NAME) {
    throw new Error('Unexpected LiveKit room name.');
  }

  return data;
}

// Display incoming video or audio tracks.
function displayRemoteTrack(track, participant) {
  const mediaElement = track.attach();

  const container = document.createElement('div');
  const label = document.createElement('p');

  label.className = 'video-label';

  if (track.kind === Track.Kind.Video) {
    mediaElement.autoplay = true;
    mediaElement.playsInline = true;

    label.textContent = `Video: ${participant.identity}`;
  } else if (track.kind === Track.Kind.Audio) {
    mediaElement.autoplay = true;
    mediaElement.controls = true;

    label.textContent = `Audio: ${participant.identity}`;
  } else {
    mediaElement.remove();
    return;
  }

  container.appendChild(label);
  container.appendChild(mediaElement);

  remoteVideos.appendChild(container);
}

// Remove media elements when their tracks are unsubscribed.
function removeRemoteTrack(track) {
  track.detach().forEach(element => {
    const container = element.parentElement;

    if (container) {
      container.remove();
    } else {
      element.remove();
    }
  });
}

// Convert browser media errors into understandable messages.
function getMediaErrorMessage(error) {
  const errorName = error?.name;

  if (
    errorName === 'NotAllowedError' ||
    errorName === 'PermissionDeniedError'
  ) {
    return (
      'Camera or microphone permission was denied. ' +
      'Please allow access in your browser settings and try again.'
    );
  }

  if (
    errorName === 'NotFoundError' ||
    errorName === 'DevicesNotFoundError'
  ) {
    return (
      'No camera or microphone was found. ' +
      'Please connect a device and try again.'
    );
  }

  if (
    errorName === 'NotReadableError' ||
    errorName === 'TrackStartError'
  ) {
    return (
      'Your camera or microphone may be in use by another application. ' +
      'Close that application and try again.'
    );
  }

  if (errorName === 'OverconstrainedError') {
    return (
      'Your camera or microphone does not support the requested settings.'
    );
  }

  if (errorName === 'SecurityError') {
    return (
      'Camera and microphone access is blocked by browser security settings. ' +
      'Please use a secure connection and check your permissions.'
    );
  }

  return (
    'Unable to access your camera or microphone. ' +
    'Please check your devices and browser permissions.'
  );
}

// Start broadcasting camera and microphone.
async function startBroadcast() {
  startButton.disabled = true;
  stopButton.disabled = true;

  try {
    setStatus('Requesting publisher token...');

    const credentials = await requestToken('publisher');
    publisherSessionId = credentials.sessionId;

    publisherRoom = new Room();

    publisherRoom.on(RoomEvent.Disconnected, () => {
      setStatus('Broadcaster disconnected.');

      startButton.disabled = false;
      stopButton.disabled = true;

      publisherRoom = null;
      localVideo.srcObject = null;
      localCameraTrack = null;
      localMicrophoneTrack = null;
    });

    setStatus('Connecting to LiveKit...');

    await publisherRoom.connect(
      credentials.serverUrl,
      credentials.token
    );

    setStatus('Connected. Requesting camera and microphone...');

    try {
      await publisherRoom.localParticipant.setCameraEnabled(true);

      localCameraTrack = publisherRoom.localParticipant
        .getTrackPublication(Track.Source.Camera)?.track;

      await publisherRoom.localParticipant.setMicrophoneEnabled(true);

      localMicrophoneTrack = publisherRoom.localParticipant
        .getTrackPublication(Track.Source.Microphone)?.track;

    } catch (mediaError) {
      console.error('Camera/microphone error:', mediaError);

      throw new Error(getMediaErrorMessage(mediaError));
    }

    if (!localCameraTrack || !localMicrophoneTrack) {
      throw new Error(
        'Camera or microphone could not be started. ' +
        'Please check your devices and browser permissions.'
      );
    }

    localCameraTrack.attach(localVideo);

    stopButton.disabled = false;

    setStatus('You are broadcasting! Waiting for viewers...');

  } catch (error) {
    console.error('Broadcast error:', error);

    await stopBroadcast(false);

    setStatus(`Broadcast failed: ${error.message}`);

  } finally {
    startButton.disabled = Boolean(
      publisherRoom?.state === 'connected'
    );
  }
}

// Stop broadcasting and release local media tracks.
async function stopBroadcast(showStatus = true) {
  if (publisherSessionId) {
    const sessionId = publisherSessionId;
    publisherSessionId = null;

    try {
      const response = await fetch(
        `/api/admin/livekit/sessions/${encodeURIComponent(sessionId)}/end`,
        {
          method: 'POST',
          credentials: 'same-origin'
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Could not end live session.');
      }

    } catch (error) {
      console.error('Session ending error:', error);
    }
  }

  try {
    if (publisherRoom) {
      const room = publisherRoom;
      publisherRoom = null;

      await room.disconnect();
    }

    if (localCameraTrack) {
      localCameraTrack.detach();
      localCameraTrack.stop();
      localCameraTrack = null;
    }

    if (localMicrophoneTrack) {
      localMicrophoneTrack.stop();
      localMicrophoneTrack = null;
    }

    localVideo.srcObject = null;

    stopButton.disabled = true;
    startButton.disabled = false;

    if (showStatus) {
      setStatus('Broadcast stopped.');
    }

  } catch (error) {
    console.error('Stop broadcast error:', error);

    setStatus(`Could not stop broadcast cleanly: ${error.message}`);
  }
}

// Join as a viewer and receive published media tracks.
async function joinViewer() {
  joinButton.disabled = true;

  try {
    setStatus('Requesting viewer token...');

    const credentials = await requestToken('viewer');
    viewerSessionId = credentials.sessionId;

    viewerRoom = new Room();

    viewerRoom.on(
      RoomEvent.TrackSubscribed,
      (track, publication, participant) => {
        displayRemoteTrack(track, participant);

        setStatus(
          `Receiving ${track.kind} from ${participant.identity}.`
        );
      }
    );

    viewerRoom.on(
      RoomEvent.TrackUnsubscribed,
      track => {
        removeRemoteTrack(track);
      }
    );

    viewerRoom.on(RoomEvent.Disconnected, async () => {
      setStatus('Viewer disconnected.');

      if (viewerSessionId) {
        const sessionId = viewerSessionId;
        viewerSessionId = null;

        try {
          const response = await fetch(
            `/api/admin/livekit/sessions/${encodeURIComponent(sessionId)}/end`,
            {
              method: 'POST',
              credentials: 'same-origin'
            }
          );

          const data = await response.json();

          if (!response.ok || !data.success) {
            throw new Error(data.error || 'Could not end viewer session.');
          }

          console.log('Viewer session ended after disconnection.');

        } catch (error) {
          console.error('Viewer disconnect cleanup error:', error);
        }
      }
    });

    setStatus('Connecting as viewer...');

    await viewerRoom.connect(
      credentials.serverUrl,
      credentials.token
    );

    leaveButton.disabled = false;

    setStatus('Connected as viewer. Waiting for a broadcaster...');

  } catch (error) {
    console.error('Viewer error:', error);

    if (viewerRoom) {
      const room = viewerRoom;
      viewerRoom = null;

      await room.disconnect();
    }

    joinButton.disabled = false;
    leaveButton.disabled = true;

    setStatus(`Viewer connection failed: ${error.message}`);
  }
}

// Leave the room and remove all remote media.
async function leaveViewer() {
  if (viewerSessionId) {
    const sessionId = viewerSessionId;
    viewerSessionId = null;

    try {
      const response = await fetch(
        `/api/admin/livekit/sessions/${encodeURIComponent(sessionId)}/end`,
        {
          method: 'POST',
          credentials: 'same-origin'
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Could not end viewer session.');
      }

    } catch (error) {
      console.error('Viewer session ending error:', error);
    }
  }

  try {
    if (viewerRoom) {
      const room = viewerRoom;
      viewerRoom = null;

      await room.disconnect();
    }

    remoteVideos.replaceChildren();

    joinButton.disabled = false;
    leaveButton.disabled = true;

    setStatus('You left the broadcast.');

  } catch (error) {
    console.error('Leave viewer error:', error);

    setStatus(`Could not leave cleanly: ${error.message}`);
  }
}

// Release local resources when the page is closed.
window.addEventListener('pagehide', () => {
  if (publisherRoom) {
    publisherRoom.disconnect();
  }

  if (viewerRoom) {
    viewerRoom.disconnect();
  }

  if (localCameraTrack) {
    localCameraTrack.stop();
  }

  if (localMicrophoneTrack) {
    localMicrophoneTrack.stop();
  }
});

// Button event listeners.
startButton.addEventListener('click', startBroadcast);
stopButton.addEventListener('click', stopBroadcast);
joinButton.addEventListener('click', joinViewer);
leaveButton.addEventListener('click', leaveViewer);
