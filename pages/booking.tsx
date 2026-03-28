import { Navbar } from "@/components/NavBar";
import { TravellerForm } from "@/components/TravellerForm";
import { StepBreadcrumb } from "@/components/StepBreadcrumb";
import { StepPlaceholder } from "@/components/StepPlaceholder";
import { useTravellerFormStore } from "@/store/useTravellerFormStore";
import { TripDetails } from "@/types/booking";
import type { GetServerSideProps, NextPage } from "next";
import Head from "next/head";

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

export const getServerSideProps: GetServerSideProps<
  BookingPageProps
> = async () => {
  // Mocked server-side data — in production this would be a real API call
  // using a trip ID from the query string, e.g. context.query.tripId
  const trip: TripDetails = {
    tripName: "Kiribati Explorer",
    destination: "Banana, Kiribati",
    departureDate: "12 Aug 2035",
    defaultTravellers: 2,
    formIntroMessage:
      "Almost there! We just need a few details to confirm your booking.",
  };

  return { props: { trip } };
};

export default BookingPage;
