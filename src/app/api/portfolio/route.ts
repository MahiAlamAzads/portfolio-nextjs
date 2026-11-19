import { NextResponse } from "next/server";
import {
  getProfile,
  getProjects,
  getServices,
  getProcessSteps,
  getTestimonials,
  getFaqs,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [profile, projects, services, processSteps, testimonials, faqs] =
      await Promise.all([
        getProfile(),
        getProjects(),
        getServices(),
        getProcessSteps(),
        getTestimonials(),
        getFaqs(),
      ]);

    return NextResponse.json({
      success: true,
      data: {
        profile,
        projects,
        services,
        processSteps,
        testimonials,
        faqs,
      },
    });
  } catch (error) {
    console.error("API error in /api/portfolio:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch portfolio data" },
      { status: 500 }
    );
  }
}
