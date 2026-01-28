export const useSound = () => {
    const playSound = (frequency: number, type: OscillatorType, duration: number, volume: number) => {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

        gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + duration);
    };

    const playClick = () => {
        playSound(800, 'sine', 0.1, 0.1);
    };

    const playWin = () => {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const playNote = (freq: number, start: number, duration: number) => {
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            oscillator.type = 'triangle';
            oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime + start);
            gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime + start);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + start + duration);
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            oscillator.start(audioCtx.currentTime + start);
            oscillator.stop(audioCtx.currentTime + start + duration);
        };

        // Arpeggio
        playNote(523.25, 0, 0.2); // C5
        playNote(659.25, 0.1, 0.2); // E5
        playNote(783.99, 0.2, 0.2); // G5
        playNote(1046.50, 0.3, 0.5); // C6
    };

    const playLoss = () => {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const playNote = (freq: number, start: number, duration: number) => {
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            oscillator.type = 'sawtooth'; // Harsher sound for loss
            oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime + start);
            gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime + start);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + start + duration);
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            oscillator.start(audioCtx.currentTime + start);
            oscillator.stop(audioCtx.currentTime + start + duration);
        };

        // Descending Arpeggio
        playNote(261.63, 0, 0.4); // C4
        playNote(196.00, 0.2, 0.4); // G3
        playNote(164.81, 0.4, 0.4); // E3
        playNote(130.81, 0.6, 0.8); // C3
    };

    return { playClick, playWin, playLoss };
};
