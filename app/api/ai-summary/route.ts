export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Simulated AI response
        const summary = `${body.name} is a strong ${body.role} with ${body.experience} of experience. Suitable for advanced frontend and system design roles.`;

        return Response.json({ summary });
    } catch (error) {
        return Response.json(
            { error: 'Failed to generate summary' },
            { status: 500 }
        );
    }
}