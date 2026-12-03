export default function PageContainer({
    children,
    className = "",
}) {
    return (
        <main className={`w-full ${className}`}>
            {children}
        </main>
    );
}