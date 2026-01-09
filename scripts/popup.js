console.log('Popup script loaded');
var controls = document.querySelector('div[role="tablist"]');
console.log(controls);
async function getCurrentTabUrl() {

    let queryOptions = { active: true, currentWindow: true };
    let [tab] = await chrome.tabs.query(queryOptions);
    return tab.url;
}

const saveButton = document.querySelector('.save-btn');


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
        controls.lastChild.style.marginLeft = '8px';
        controls.lastChild.style.borderRadius = '10px';
        controls.lastChild.style.cursor = 'pointer';
}

saveButton.addEventListener('click', async () => {
    const url = await getCurrentTabUrl();
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    const xPattern = /https:\/\/(?:x|twitter)\.com\/([^\/]+)\/status\/(\d+)/;
    const match = url.match(xPattern);
    
    if(url==='https://x.com/compose/post' || match){

        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: addButtonToTwitter,
        });
    
        

    }
});