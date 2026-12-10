
function exportData() {
    if (!entries.length) {
        toast('NO PASSWORDS TO EXPORT', 'error');
        return;
    }

    if (!sessionKey) {
        toast('PLEASE UNLOCK YOUR VAULT', 'error');
        return;
    }

    // Convert password entries into normal readable text
    let text = 'PASSWORD CIPHER - PASSWORD LIST\n';
    text += '====================================\n\n';
    text += `Exported: ${new Date().toLocaleString()}\n\n`;

    entries.forEach((entry, index) => {
        const password = decrypt(entry.encPwd, sessionKey);

        text += `${index + 1}. ${entry.site || 'Unnamed site'}\n`;
        text += `Username: ${entry.username || 'N/A'}\n`;
        text += `Password: ${password || '[Unable to decrypt]'}\n`;
        text += `Category: ${entry.category || 'N/A'}\n`;
        text += `URL: ${entry.url || 'N/A'}\n`;
        text += `Notes: ${entry.notes || 'N/A'}\n`;
        text += '------------------------------------\n\n';
    });

    // Download as TXT file
    const blob = new Blob([text], {
        type: 'text/plain;charset=utf-8'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'Password-Cipher-Passwords.txt';

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    toast('PASSWORDS EXPORTED AS TXT', 'success');
}
