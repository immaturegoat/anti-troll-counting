# Anti Troll-Counting

Tired of someone continuing to ruin your counting streak? Unable to do anything because they have admin?

Don't worry. With this userscript written for the Discord Web Client, you can stay warned of their antics. 

It highlights any messages sent by the user in question in the counting channel that have a checkmark reaction. 

## IMPORTANT: WHILE THIS HIGHLIGHTS ALL THEIR MESSAGES WITH A CHECKMARK, IT DOES NOT MEAN THAT EVERY HIGHLIGHTED MESSAGE IS WRONG

This is just because I don't think its possible to automatically check who sent the reaction, so in this case, it's better to be safe than sorry. When you see the red, it is a reminder to hover over the checkmark and verify that their count is accurate. 

## Installation

Download the extension Violentmonkey on the browser you use. [Chrome Web Store](https://chromewebstore.google.com/detail/violentmonkey/jinjaccalgkegednnccohejagnlnfdag)

Click on the extension, and follow instructions. 

### It will ask you to enable userscripts for the extension. 

To enable userscripts on chrome, visit [this](chrome://extensions/)

Click details on Violentmonkey

<img width="416" height="215" alt="Screenshot 2026-12-29 at 10 05 22 PM" src="https://github.com/user-attachments/assets/442de84c-f320-43e2-89f1-3b59e4dfcaf6" />

And scroll down to enable userscripts.

<img width="681" height="85" alt="Screenshot 2026-12-29 at 10 05 40 PM" src="https://github.com/user-attachments/assets/2d07295a-9c87-4d96-bd74-1c06a35b2ebd" />

Once you finish, go to the [Discord Web Client](https://discord.com/channels/@me)

Go to your bookmarks and click on Violentmonkey.

<img width="83" height="39" alt="Screenshot 2026-12-29 at 10 06 23 PM" src="https://github.com/user-attachments/assets/a8e42673-e9b9-4d69-85c2-001109933c23" />

Click the plus icon to create a new userscript.

<img width="323" height="51" alt="Screenshot 2026-12-29 at 10 01 31 PM" src="https://github.com/user-attachments/assets/fdfafffc-d2f3-4239-932b-76cdb08cacce" />

Paste the code from [script.js](script.js).

Now, it is time to grab the necessary channel and user ids. 

First, make sure that you have Developer Mode on in Discord. Go to settings, scroll until you find Developer, and then enable Developer Mode. 

<img width="799" height="213" alt="Screenshot 2026-12-29 at 10 02 20 PM" src="https://github.com/user-attachments/assets/bb417bd9-45ca-436e-bb2b-5d9b7d1b605b" />

To grab the channel id, right click the necessary channel and click copy channel id. 

<img width="181" height="580" alt="Screenshot 2026-12-29 at 10 03 02 PM" src="https://github.com/user-attachments/assets/1adf139d-04c2-49e4-8729-e225350540b3" />

Paste it into the correct spot in the script, making sure that it is a string. (Keep the quotes around it). 

Similarly, to grab the user id, right click the offender and click copy user id.

<img width="154" height="580" alt="Screenshot 2026-12-29 at 10 04 08 PM" src="https://github.com/user-attachments/assets/433998aa-c619-41f2-98bb-3f79423976a5" />

Again, paste it into the correct spot in the script. 

When you are done, click save and close in the top right corner, and then refresh Discord. It should now be working. 

Happy counting!
