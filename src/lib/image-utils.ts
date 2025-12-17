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
                // Use environment variable or fallback to localhost
                const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
                return `${baseUrl}/storage/view?key=${key}`;
            }
        } catch (e) {
            console.error('Error parsing S3 URL:', e);
        }
    }

    return url;
}
