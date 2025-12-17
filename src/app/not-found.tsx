import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
            <h2 className="mb-4 text-4xl font-heading font-bold">Lost</h2>
            <p className="mb-8 text-muted-foreground font-sans">Could not find requested resource</p>
            <Link
                href="/"
                className="rounded-md bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90 transition-colors font-sans"
            >
                Return Home
            </Link>
        </div>
    )
}
