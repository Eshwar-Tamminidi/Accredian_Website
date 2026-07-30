import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, corporateEmail, phone, companyName, teamSize, programInterest, message } = body;

    // Validation
    if (!fullName || !corporateEmail || !companyName) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields (fullName, corporateEmail, companyName).' },
        { status: 400 }
      );
    }

    // In a production environment, you could write to a database (Prisma / PostgreSQL / MongoDB)
    // or forward to a CRM API like HubSpot / Salesforce.
    console.log('New Enterprise Lead Captured:', {
      fullName,
      corporateEmail,
      phone,
      companyName,
      teamSize,
      programInterest,
      message,
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Lead submitted successfully! Our enterprise team will contact you shortly.',
        leadData: {
          fullName,
          corporateEmail,
          companyName,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error processing lead submission:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error while submitting lead.' },
      { status: 500 }
    );
  }
}
