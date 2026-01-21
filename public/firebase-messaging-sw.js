importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

const firebaseConfig = {
    apiKey: "AIzaSyA544q-nw5IHcRuddM_n0jTDI4GW_QRHKc",
    authDomain: "newsbite-81ed4.firebaseapp.com",
    projectId: "newsbite-81ed4",
    storageBucket: "newsbite-81ed4.firebasestorage.app",
    messagingSenderId: "260912959351",
    appId: "1:260912959351:web:7a7164b53062002418db72",
    measurementId: "G-N278ZJ411K"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log('[firebase-messaging-sw.js] Received background message ', payload);
    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/icons/icon-192x192.png' // Modify path as needed
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});
