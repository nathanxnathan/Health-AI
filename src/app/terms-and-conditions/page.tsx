import { type Metadata } from 'next';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Terms and Conditions — Health AI',
  description: 'Terms and Conditions for Health AI application.',
};

export default function TermsAndConditions() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">Terms and Conditions</h1>
        <p className="mb-4 text-sm text-muted-foreground">Last Updated: February 25, 2026</p>

        <div className="space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-3">1. Agreement to Terms</h2>
            <p>
              These Terms and Conditions constitute a legally binding agreement made between you,
              whether personally or on behalf of an entity (“you”) and Singapore Ecommerce Centre
              Pte Ltd (“we,” “us” or “our”), concerning your access to and use of the Health AI
              application as well as any other media form, media channel, mobile website or mobile
              application related, linked, or otherwise connected thereto (collectively, the
              “Site”).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">2. Intellectual Property Rights</h2>
            <p>
              Unless otherwise indicated, the Site and the Application are our proprietary property
              and all source code, databases, functionality, software, website designs, audio,
              video, text, photographs, and graphics on the Site (collectively, the “Content”) and
              the trademarks, service marks, and logos contained therein (the “Marks”) are owned or
              controlled by us or licensed to us, and are protected by copyright and trademark laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">3. User Representations</h2>
            <p className="mb-2">By using the Site, you represent and warrant that:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                All registration information you submit will be true, accurate, current, and
                complete.
              </li>
              <li>
                You will maintain the accuracy of such information and promptly update such
                registration information as necessary.
              </li>
              <li>
                You have the legal capacity and you agree to comply with these Terms and Conditions.
              </li>
              <li>You are not a minor in the jurisdiction in which you reside.</li>
              <li>
                You will not access the Site through automated or non-human means, whether through a
                bot, script or otherwise.
              </li>
              <li>You will not use the Site for any illegal or unauthorized purpose.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">4. Medical & Fitness Disclaimer</h2>
            <div className="p-4 bg-muted/30 border border-muted rounded-lg space-y-4">
              <p className="font-semibold text-red-500/90">
                IMPORTANT: WE ARE NOT DOCTORS OR PROFESSIONAL HEALTH COACHES.
              </p>
              <p>
                The Health AI application provides information, estimations, and tools for tracking
                health and fitness metrics based on data you input. It is <strong>not</strong> a
                medical device and should not be used to diagnose, treat, cure, or prevent any
                medical condition.
              </p>
              <p>
                The content provided, including AI-generated insights, nutritional estimations, and
                workout suggestions, is for{' '}
                <strong>informational and educational purposes only</strong>. It is not a substitute
                for professional medical advice, diagnosis, or treatment.
              </p>
              <p>
                Always seek the advice of your physician or other qualified health provider with any
                questions you may have regarding a medical condition, diet change, or new exercise
                regimen. Never disregard professional medical advice or delay in seeking it because
                of something you have read on this Application.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              5. AI Technology & Third-Party Processing
            </h2>
            <div className="p-4 bg-muted/30 border border-muted rounded-lg space-y-4">
              <p className="font-semibold">⚠️ Consent to AI Processing of Your Data</p>
              <p>
                Our Application uses Artificial Intelligence (AI), specifically{' '}
                <strong>Google Gemini (a large language model operated by Google LLC)</strong>, to
                analyse food images and estimate nutritional content. By using the AI food scanning
                feature, you expressly acknowledge, consent to, and agree that:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Your food images will be sent to Google&apos;s servers</strong> for
                  processing. When you capture or upload a food photo for AI analysis, the image is
                  transmitted from your device to our servers and then forwarded to Google&apos;s
                  Gemini API via a third-party routing service (OpenRouter) for nutritional
                  estimation.
                </li>
                <li>
                  <strong>Only the food image and an analysis prompt</strong> are sent to Google. We
                  do not include your name, email, account ID, or any other personally identifiable
                  information in the request to Google.
                </li>
                <li>
                  Google may process the image data in accordance with their API terms of service.
                  Neither Google nor OpenRouter uses images submitted via their paid API services to
                  train their AI models.
                </li>
                <li>
                  AI results are <strong>estimates only</strong> and may not be 100% accurate.
                  Factors such as lighting, portion size, food preparation method, and hidden
                  ingredients can affect the accuracy of the analysis.
                </li>
                <li>
                  You should <strong>always verify</strong> important nutritional information (e.g.,
                  for insulin dosage, severe allergies, or medical dietary requirements) with
                  official sources or qualified medical professionals.
                </li>
                <li>
                  We are not responsible for any errors, omissions, or inaccuracies in AI-generated
                  nutritional data. The AI may occasionally produce incorrect or misleading results
                  (&quot;hallucinations&quot;).
                </li>
                <li>
                  <strong>Use of this feature is entirely voluntary.</strong> You may log meals
                  manually at any time without any image being sent to a third-party AI service.
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">6. AI-Generated Content Disclaimer</h2>
            <p className="mb-2">
              All nutritional estimates, meal analyses, and health insights generated by the AI
              features of this Application are provided on an &quot;as-is&quot; basis. You
              acknowledge that:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                AI-generated results should be treated as <strong>approximate guidance</strong>, not
                definitive nutritional facts.
              </li>
              <li>
                The Application provides an &quot;Edit&quot; function allowing you to correct any
                AI-generated nutritional data before saving it to your food log.
              </li>
              <li>
                We implement safety filters in our AI prompts to reject inappropriate content, but
                no filter system is perfect. If you encounter inappropriate AI output, please report
                it to us immediately.
              </li>
              <li>
                We reserve the right to modify, update, or change the AI models and third-party
                providers used for food analysis at any time. We will update our Privacy Policy
                accordingly if the provider changes.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">7. Prohibited Activities</h2>
            <p>
              You may not access or use the Site for any purpose other than that for which we make
              the Site available. The Site may not be used in connection with any commercial
              endeavors except those that are specifically endorsed or approved by us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">8. Limitation of Liability</h2>
            <p>
              In no event will we or our directors, employees, or agents be liable to you or any
              third party for any direct, indirect, consequential, exemplary, incidental, special,
              or punitive damages, including lost profit, lost revenue, loss of data, or other
              damages arising from your use of the site or application, including but not limited to
              reliance on AI-generated nutritional estimates or health insights. You solely assume
              the risk of using the application and reliance on any information provided therein,
              including AI-generated content.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">9. Termination</h2>
            <p>
              We reserve the right to, in our sole discretion and without notice or liability, deny
              access to and use of the Site (including blocking certain IP addresses), to any person
              for any reason or for no reason, including without limitation for breach of any
              representation, warranty, or covenant contained in these Terms and Conditions or of
              any applicable law or regulation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">10. Contact Us</h2>
            <p>
              In order to resolve a complaint regarding the Site or to receive further information
              regarding use of the Site, please contact us at:
            </p>
            <address className="mt-2 not-italic">
              <strong>Singapore Ecommerce Centre Pte Ltd</strong>
              <br />
              Email: marketing@nanosingaporeshop.com
              <br />
              Website: sgecentre.com
            </address>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
