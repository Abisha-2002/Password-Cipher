
function exportData() {
    if (!entries.length) {
        toast('NO PASSWORDS TO EXPORT', 'error');
        return;
    }

    if (!sessionKey) {
        toast('UNLOCK THE VAULT BEFORE EXPORTING', 'error');
        return;
    }

    // Create normal text content
    let text = 'PASSWORD CIPHER - PASSWORD LIST\n';
    text += '==================================\n';
    text += `Exported: ${new Date().toLocaleString()}\n\n`;

    entries.forEach((entry, index) => {
        const password = decrypt(entry.encPwd, sessionKey);

        text += `${index + 1}. ${entry.site || 'Unnamed site'}\n`;
        text += `Username: ${entry.username || 'N/A'}\n`;
        text += `Password: ${password || '[Unable to decrypt]'}\n`;
        text += `Category: ${entry.category || 'N/A'}\n`;
        text += `URL: ${entry.url || 'N/A'}\n`;
        text += `Notes: ${entry.notes || 'N/A'}\n`;
        text += '----------------------------------\n\n';
    });

    // Create TXT file
    const blob = new Blob([text], {
        type: 'text/plain;charset=utf-8'
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');

    a.href = url;
    a.download = `password-cipher-export-${Date.now()}.txt`;

    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);

    toast('PASSWORDS EXPORTED AS TEXT FILE', 'success');
}
