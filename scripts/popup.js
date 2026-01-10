console.log('Popup script loaded');
// var controls = document.querySelector('div[role="tablist"]');
// console.log(controls);
async function getCurrentTabUrl() {

    let queryOptions = { active: true, currentWindow: true };
    let [tab] = await chrome.tabs.query(queryOptions);
    return tab.url;
}

const saveButton = document.querySelector('.save-btn');


function addButtonToInstagramMessages() {
    var controls = document.querySelectorAll('.x6s0dn4')[28]
    async function rectify(message) {
        console.log('Rectifying message:', message);
    }

    controls.appendChild(document.createElement('button')).innerText = 'Grammar Check Pro'; 
    controls.lastChild.addEventListener('click', () => {
        var message = document.querySelector('span[data-lexical-text="true"]').innerHTML;
        rectify(message); 
    });
    const instaGradient = "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)";

    // Apply styles
    controls.lastChild.style.background = instaGradient;
    controls.lastChild.style.color = 'White';
    controls.lastChild.style.font = 'bold 14px Arial, sans-serif';
    controls.lastChild.style.border = 'none';
    controls.lastChild.style.padding = '4px 8px';
    controls.lastChild.style.marginLeft = '8px';
    controls.lastChild.style.borderRadius = '10px';
    controls.lastChild.style.cursor = 'pointer';

}


function addButtonToTwitter() {
    var controls = document.querySelector('div[role="tablist"]');
    async function rectify(tweet) {
        console.log('Rectifying tweet:', tweet);
    }
        controls.appendChild(document.createElement('button')).innerText = 'Grammar Check Pro'; 
        controls.lastChild.addEventListener('click', () => {
            const tweet = document.querySelector('span[data-text="true"]').innerHTML;
            rectify(tweet); 
        });

        

        controls.lastChild.style.backgroundColor = '#1D9BF0';
        controls.lastChild.style.color = 'Black';
        controls.lastChild.style.border = 'none';
        controls.lastChild.style.padding = '4px 8px';
        controls.lastChild.style.marginLeft = '4px';
        controls.lastChild.style.borderRadius = '10px';
        controls.lastChild.style.cursor = 'pointer';
}

function addButtonToInstagramCaptions() {
   var controls = document.querySelectorAll('img[draggable="false"]')[1].parentElement.parentElement.parentElement.parentElement
   console.log(controls);
    async function rectify(caption) {
        console.log('Rectifying caption:', caption);
    }

    controls.appendChild(document.createElement('button')).innerText = '➕'; 
    controls.lastChild.addEventListener('click', () => {
        var caption = document.querySelector('span[data-lexical-text="true"]').innerHTML;
        rectify(caption); 
    });
    const instaGradient = "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)";

    // Apply styles
    controls.lastChild.style.background = instaGradient;
    controls.lastChild.style.color = 'White';
    controls.lastChild.style.border = 'none';
    controls.lastChild.style.padding = '2px';
    controls.lastChild.style.marginLeft = '8px';
    controls.lastChild.style.borderRadius = '2px';
    controls.lastChild.style.cursor = 'pointer';
}

function addButtonToLinkedinCaptions() {
   var controls = document.querySelector('.share-creation-state__schedule-and-post-container')
    
   console.log(controls);
    async function rectify(caption) {
        console.log('Rectifying caption:', caption);
    }

    controls.appendChild(document.createElement('button')).innerText = '➕'; 
    controls.lastChild.addEventListener('click', () => {
        var caption = document.querySelector('div.ql-editor p').innerHTML;
        rectify(caption); 
    });

    // Apply styles
    controls.lastChild.style.background = "#0A66C2";
    controls.lastChild.style.color = 'White';
    controls.lastChild.style.border = 'none';
    controls.lastChild.style.padding = '2px';
    controls.lastChild.style.marginLeft = '8px';
    controls.lastChild.style.borderRadius = '2px';
    controls.lastChild.style.cursor = 'pointer';
}

function addButtonToLinkedinComments() {
    var controls = document.querySelector("button.comments-comment-box__submit-button--cr").parentElement


   console.log(controls);
    async function rectify(caption) {
        console.log('Rectifying caption:', caption);
    }

    controls.appendChild(document.createElement('button')).innerText = '➕'; 
    controls.lastChild.addEventListener('click', () => {
        var caption = document.querySelector('div.ql-editor p').innerHTML;
        rectify(caption); 
    });

    // Apply styles
    controls.lastChild.style.background = "#0A66C2";
    controls.lastChild.style.color = 'White';
    controls.lastChild.style.border = 'none';
    controls.lastChild.style.padding = '2px';
    controls.lastChild.style.marginLeft = '8px';
    controls.lastChild.style.borderRadius = '2px';
    controls.lastChild.style.cursor = 'pointer';
}

function addButtonToDiscordMessages() {
    var controls = document.querySelector('div.app-launcher-entrypoint').parentElement
    async function rectify(message) {
        console.log('Rectifying message:', message);
    }

    controls.appendChild(document.createElement('button')).innerText = '➕'; 
    controls.lastChild.addEventListener('click', () => {
        var message = document.querySelector('textarea').innerHTML;
        rectify(message); 
    });

    // Apply styles
    controls.lastChild.style.background = "#ffffff";
    controls.lastChild.style.color = 'White';
    controls.lastChild.style.border = 'none';
    controls.lastChild.style.padding = '2px';
    controls.lastChild.style.marginLeft = '8px';
    controls.lastChild.style.borderRadius = '2px';
    controls.lastChild.style.cursor = 'pointer';
}

saveButton.addEventListener('click', async () => {
    const url = await getCurrentTabUrl();
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    const xPattern = /https:\/\/(?:x|twitter)\.com\/([^\/]+)\/status\/(\d+)/;
    var match = url.match(xPattern);
    
    if(url==='https://x.com/compose/post' || match){

        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: addButtonToTwitter,
        });

    }

    var regex = /https?:\/\/(?:www\.)?instagram\.com\/direct\/t\/(\d+)/;
    match = url.match(regex);

    if(match){
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: addButtonToInstagramMessages,
        });
    }

    regex = /(?:instagram\.com\/)([A-Za-z0-9_.]+)/;
    match = url.match(regex);

    if (match) {
        console.log('Instagram profile detected');
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: addButtonToInstagramCaptions,
        });
    }

    regex = /\/in\/([\w-]+)\/overlay\/([\w-]+)/;
    match = url.match(regex);

    if (match) {
        console.log('Linkedin profile detected');
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: addButtonToLinkedinCaptions,
        });
    }

    // comments-comment-box__submit-button--cr
    regex = /\/in\/([\w\-\x80-\xff%]+)\/recent-activity/;
    match = url.match(regex);

    if (match) {
        console.log('Linkedin profile Comment section detected');
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: addButtonToLinkedinComments,
        });
    }

    // regex = /\/in\/([\w\-\x80-\xff%]+)\/recent-activity/;
    // match = url.match(regex);

    if (url.startsWith("https://discord.com/channels/")) {
        console.log('Discord Comment section detected');
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: addButtonToDiscordMessages,
        });
    }
});

