let browser = "Chrome"
//let browser = "EdGe"
//let browser = ""

const chromeBrowserVersion = "158.0.8127.89"
const edgeBrowserVersion = "158.0.4370.61"

//called/callback function:
function displayBrowserVersion(browserName) {
    if (browserName.toLowerCase() === 'chrome') {
        console.log("Chrome browser version is: ", chromeBrowserVersion)
    } else if (browserName.toLowerCase() === 'edge') {
        console.log("Edge browser version is: ", edgeBrowserVersion)
    }
    else {
        console.log("Invalid browser name")
    }

}

//calling/caller function:
function checkBrowserVersion(browserName, callback) {
    console.log("Checking browser version...")
    setTimeout(() => {
        callback(browserName)
    }, 2000) // 2-second delay

}
checkBrowserVersion(browser, displayBrowserVersion)
