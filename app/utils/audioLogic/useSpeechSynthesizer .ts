// import AWS from '@aws-sdk/client-polly';
// import { Audio } from 'expo-av';
// import React, { useState } from 'react';

// const convertTextToSpeech = (text, language) => {
//     const pollyClient = new AWS.Polly();
//     const params = {
//         Text: text,
//         LanguageCode: language,
//     };

//     return pollyClient.synthesizeSpeech(params).promise();
// };

// const saveAudioToFile = (audioData, fileName) => {
//     const file = new Audio.Blob(audioData, { type: 'audio/mp3' });
//     const path = `${fileName}.mp3`;
//     file.save(path, { type: 'audio/mp3' });
// };

// const useSpeechSynthesizer = () => {
//     const [text, setText] = useState('');
//     const [language, setLanguage] = useState('en-US');
//     const [audioData, setAudioData] = useState(null);

//     const handleTextChange = (event): void => {
//         setText(event.target.value);
//     };

//     const handleLanguageChange = (event): void => {
//         setLanguage(event.target.value);
//     };

//     const handleSynthesize = (): void => {
//         convertTextToSpeech(text, language)
//             .then((result) => {
//                 setAudioData(result.AudioStream);
//             })
//             .catch((error) => {
//                 console.log(error);
//             });
//     };

//     return {
//         text,
//         language,
//         audioData,
//         handleTextChange,
//         handleLanguageChange,
//         handleSynthesize,
//     };
// };

// export default useSpeechSynthesizer;
