import { Resend } from "resend"

const resendApiKey = process.env.RESEND_API_KEY || ""
const resend = resendApiKey ? new Resend(resendApiKey) : null

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, phone, mobile, subject, message, plotCategory, visitDate } = body
    const contactPhone = mobile || phone || "Not specified"
    const contactEmail = email || "Not specified"
    const selectedPlot = plotCategory || "General Inquiry"
    const scheduledDate = visitDate || "Not specified"
    const leadSubject = subject || `New Inquiry: Mahalaxmi Nagar 51 (${selectedPlot})`

    if (resend) {
      await resend.emails.send({
        from: "Contact Form <onboarding@resend.dev>",
        to: "takotepankaj6@gmail.com",
        subject: leadSubject,
        html: `
          <h2>New Inquiry - Mahalaxmi Nagar 51 (Anaya Township)</h2>
          <p><strong>Name:</strong> ${name || "Anonymous"}</p>
          <p><strong>Mobile / Phone:</strong> ${contactPhone}</p>
          <p><strong>Email:</strong> ${contactEmail}</p>
          <p><strong>Plot Category:</strong> ${selectedPlot}</p>
          <p><strong>Preferred Visit Date / Note:</strong> ${scheduledDate}</p>
          <p><strong>Message / Details:</strong></p>
          <p>${message || "No additional message"}</p>
        `,
      })
    } else {
      console.warn("RESEND_API_KEY is not set. Email notification skipped.")
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error("Resend error:", error)
    return Response.json({ success: false, error: String(error) }, { status: 500 })
  }
}
