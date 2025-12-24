export function getImageUrl(url: string | null | undefined): string {
    if (!url) return 'https://via.placeholder.com/800x400?text=No+Image';

    // Check if it's a direct S3 URL (Old format)
    // Format: https://bucket.s3.region.amazonaws.com/uploads/key.ext
    if (url.includes('amazonaws.com') && !url.includes('/api/storage/view')) {
        try {
            // Extract the key (everything after the domain)
            const parts = url.split('.amazonaws.com/');
            if (parts.length > 1) {
                const key = parts[1];
                // Construct Proxy URL
                return `/api/storage/view?key=${key}`;
            }
        } catch (e) {
            console.error('Error parsing S3 URL:', e);
        }
    }

    // Fix broken default avatar
    if (url && url.includes('example.com/default-avatar')) {
        return 'https://ui-avatars.com/api/?name=Newsbite+User&background=random';
    }

    return url;
}
