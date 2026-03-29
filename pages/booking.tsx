import { Navbar } from "@/components/NavBar";
import { TravellerForm } from "@/components/TravellerForm";
import { StepBreadcrumb } from "@/components/StepBreadcrumb";
import { StepPlaceholder } from "@/components/StepPlaceholder";
import { useTravellerFormStore } from "@/store/useTravellerFormStore";
import { TripDetails } from "@/types/booking";
import type { GetServerSideProps, NextPage } from "next";
import Head from "next/head";
import { fetchTripById } from "@/lib/api";

interface BookingPageProps {
  trip: TripDetails;
}

const BookingPage: NextPage<BookingPageProps> = ({ trip }) => {
  const { currentStep } = useTravellerFormStore();

  return (
    <>
      <Head>
        <title>Traveller details for {trip.tripName} | TravelLocal</title>
        <meta
          name="description"
          content="Enter your traveller details to complete your booking."
        />
      </Head>
      <div className="min-h-screen bg-stone-50">
        <Navbar />

        <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
          <div className="mb-8">
            <StepBreadcrumb />
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white px-6 py-8 shadow-sm sm:px-8">
            {currentStep === 1 && (
              <StepPlaceholder
                stepId={1}
                title="Trip selection"
                description="You will be able to browse and choose your trip soon."
              />
            )}

            {currentStep === 2 && <TravellerForm trip={trip} />}

            {currentStep === 3 && (
              <StepPlaceholder
                stepId={3}
                title="Confirmation"
                description="You will be able to review and confirm your booking soon."
              />
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export const getServerSideProps: GetServerSideProps<BookingPageProps> = async (
  context,
) => {
  // hardcoded fallback (See NOTES.md)
  const tripId = (context.query.tripId as string) ?? "ki-002";

  try {
    const trip = await fetchTripById(tripId);

    if (!trip) {
      return { notFound: true };
    }

    return { props: { trip } };
  } catch (error) {
    console.error("Failed to fetch trip:", error);

    return {
      redirect: {
        destination: "/error",
        permanent: false,
      },
    };
  }
};
export default BookingPage;
