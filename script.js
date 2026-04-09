// Convert text to ASCII (decimal, binary, hex)
function convertToAscii() {
    // Get the input text
    const input = document.getElementById("input").value;

    // Validate input
    if (!input) {
        alert("Please enter some text");
        return;
    }

    // Prepare arrays to hold results
    let decimalResult = [];
    let binaryResult = [];
    let hexResult = [];

    // Convert each character to its ASCII code and format it
    for (let char of input) {
        let code = char.charCodeAt(0);

        // Store results in respective arrays
        decimalResult.push(code);
        binaryResult.push(code.toString(2));
        hexResult.push(code.toString(16));
    }
// Display results in the output textareas
    document.getElementById("decimalOutput").value = decimalResult.join(" ");
    document.getElementById("binaryOutput").value = binaryResult.join(" ");
    document.getElementById("hexOutput").value = hexResult.join(" ");
}
    // Clear input and output fields
function clearText() {
    document.getElementById("input").value = "";
    document.getElementById("decimalOutput").value = "";
    document.getElementById("binaryOutput").value = "";
    document.getElementById("hexOutput").value = "";
}