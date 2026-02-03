// past your api key here VVVVVVVVVVVVVVVVV
// const apiKey = "YOUR_API key HERE"

async function getCurrentTabUrl() {
    let queryOptions = { active: true, currentWindow: true };
    let [tab] = await chrome.tabs.query(queryOptions);
    return tab?.url || "";
}

const saveButton = document.querySelector('.save-btn');

saveButton.addEventListener('click', async () => {
    const url = await getCurrentTabUrl();
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if(document.querySelector('.ai-grammar-fix-btn')) return;


    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        args: [apiKey, url],
        func: (key, currentUrl) => {

            const injectText = (el, text) => {
                el.focus();
                
                // 1. Clear everything using a range
                const range = document.createRange();
                range.selectNodeContents(el);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
                document.execCommand('delete', false, null);

                // 2. The "Deep Injection": 
                // Many modern editors listen for 'beforeinput' to update their internal state.
                const dataTransfer = new DataTransfer();
                dataTransfer.setData('text/plain', text);

                const beforeInputEvent = new InputEvent('beforeinput', {
                    inputType: 'insertFromPaste',
                    dataTransfer: dataTransfer,
                    bubbles: true,
                    cancelable: true,
                });
                el.dispatchEvent(beforeInputEvent);

                // 3. Physical update
                document.execCommand('insertText', false, text);

                // 4. Force state sync for React/Lexical
                // This 'input' event with 'insertText' type is the key for X and Instagram
                const inputEvent = new InputEvent('input', {
                    inputType: 'insertText',
                    data: text,
                    bubbles: true,
                });
                el.dispatchEvent(inputEvent);

                // 5. Blurring and focusing triggers the app's validation logic
                el.dispatchEvent(new Event('blur', { bubbles: true }));
                el.focus();
            };

            const fetchRectifiedText = async (text) => {
                try {
                    // Note: Changed to gemini-1.5-flash for reliability
                    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ 
                            contents: [{ parts: [{ text: `Rectify grammar. Output ONLY the corrected text: "${text}"` }] }] 
                        })
                    });
                    const data = await res.json();
                    return data.candidates?.[0]?.content?.parts?.[0]?.text || text;
                } catch (e) { return text; }
            };

            // --- Robust Target Selectors ---
            let controls, editor, btnId;
            if (currentUrl.includes('x.com') || currentUrl.includes('twitter.com')) {
                editor = document.querySelector('div[role="textbox"]');
                controls = document.querySelector('div[data-testid="toolBar"]')?.firstChild || document.querySelector('div[role="tablist"]');
                btnId = 'ai-grammar-x';
            } else if (currentUrl.includes('instagram.com')) {
                editor = document.querySelector('div[role="textbox"], div[aria-label*="Write a caption"]');
                controls = editor?.parentElement;
                btnId = 'ai-grammar-insta';
            } else if (currentUrl.includes('linkedin.com')) {
                editor = document.querySelector('.ql-editor');
                controls = document.querySelector('.share-creation-state__member-group-container');
                btnId = 'ai-grammar-li';
            } else if (currentUrl.includes('discord.com')) {
                editor = document.querySelector('div[role="textbox"]');
                controls = document.querySelector('div[class*="buttons-"]');
                btnId = 'ai-grammar-discord';
            }

            if (!editor || document.getElementById(btnId)) return;

            const btn = document.createElement('button');
            btn.id = btnId;
            btn.classList.add('ai-grammar-fix-btn');
            btn.innerText = 'Fix ✨';
            Object.assign(btn.style, {
                backgroundColor: '#000', color: '#fff', border: '1px solid #ccc',
                padding: '4px 10px', marginLeft: '5px', borderRadius: '15px',
                cursor: 'pointer', fontSize: '12px', fontWeight: 'bold'
            });

            btn.onclick = async (e) => {
                e.preventDefault();
                const textToFix = editor.innerText || editor.textContent;
                if (!textToFix.trim()) return;

                btn.innerText = '...';
                const fixed = await fetchRectifiedText(textToFix);
                
                injectText(editor, fixed);
                btn.innerText = 'Fix ✨';
            };
                if (controls) controls.appendChild(btn);
                else editor.after(btn);

        }
    });
});
