export default function Section({ title, children }) {
    return (
        <section className="my-10 p-6 border-l-4 border-red-600 bg-gray-900/50 rounded-r-lg">
            <h2 className="text-3xl font-bold mb-4 text-red-500">{title}</h2>
            {children}
        </section>
    )
}