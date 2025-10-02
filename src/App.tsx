import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { Button } from "./components/ui/button";
import { SparklesCore } from "./components/ui/shadcn-io/sparkles";
import { AuroraBackground } from "./components/ui/shadcn-io/aurora-background";
import { AppleHelloEnglishEffect } from "./components/ui/shadcn-io/apple-hello-effect";
import { BackgroundGradient } from "./components/ui/shadcn-io/background-gradient";
import { ProjectCard } from "./components/ui/ProjectCard";
import { HexagonBackground } from "./components/ui/shadcn-io/hexagon-background";

function App() {
  return (
    <div className="w-full h-screen bg-black text-foreground">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
        {/* Sparkles background */}
        <SparklesCore
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="absolute inset-0 w-full h-full"
          particleColor="#FFFFFF"
          speed={1}
        />

        {/* Hero content */}
        <div className="absolute z-20 flex flex-col items-center justify-center text-center">
          <h1 className="text-6xl font-bold text-white flex flex-col items-center space-y-2">
            <AppleHelloEnglishEffect speed={1.5} />
            <span>I'm Samy 👋</span>
          </h1>
          <p className="mt-4 text-xl text-gray-300 max-w-xl">
            A passionate iOS & React developer crafting apps and experiences.
          </p>
          <Button className="mt-6">See My Work</Button>
        </div>
      </section>

      <AuroraBackground>
        <div className="relative z-10 flex items-center justify-center">
          {/* Glass Card */}
          <BackgroundGradient className="rounded-[22px] w-[56%] bg-white dark:bg-zinc-900">
            {/* Left - Image */}
            <div className="w-full md:w-1/3">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/profile-pic.png"
                  alt="Samy"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Right - Content */}
            <div className="text-center md:text-left text-white space-y-4">
              <h2 className="text-3xl font-semibold">About Me</h2>
              <p>
                I build apps that connect people with culture and technology.
                My journey spans iOS, Flutter, and full-stack development. I
                love crafting intuitive user experiences and exploring new
                technologies to deliver high-quality products.
              </p>
              <p>
                Outside of development, I enjoy traveling, learning about
                different cultures, and sharing my experiences through
                interactive apps and content.
              </p>
            </div>
          </BackgroundGradient>
        </div>
      </AuroraBackground>

      {/* Projects Section */}
      <section className="min-h-screen flex flex-col items-start justify-center bg-muted px-6 space-y-12">
        {/* Portfolio & Skills */}
        <div className="w-full max-w-5xl">
          <h2 className="text-2xl font-semibold mb-4 text-left">
            School & Skills
          </h2>
          <div className="flex flex-row gap-6">
            <ProjectCard
              name="Pyramid"
              image="/pyramid.png"
              description="Pyramid Firmenkontaktmesse is a mobile app for a job fair event in Germany."
              buttonLabel="Website"
              link="https://app.pyramid.tha.de/"
            />
            <ProjectCard
              name="Culterra"
              image="/culterra.png"
              description="A flutter app for travel and culture enthusiasts."
              buttonLabel="Github"
              link="https://github.com/THA-Culterra/flutter-app"
            />
            <ProjectCard
              name="Weelz"
              image="/weelz.png"
              description="An iOS app for a car renting service."
              buttonLabel="Github"
              link="https://github.com/RMehdid/Weelz"
            />
            <ProjectCard
              name="Parallax"
              image="/parallax.png"
              description="SwiftUI Parallax effect library."
              buttonLabel="Github"
              link="https://github.com/RMehdid/ParallaxKit"
            />
          </div>
        </div>

        {/* Professional Projects */}
        <div className="w-full max-w-5xl">
          <h2 className="text-2xl font-semibold mb-4 text-left">
            Professional Projects
          </h2>
          <div className="flex flex-row gap-6">
            <ProjectCard
              name="Yassir"
              image="/yassir.png"
              description="Yassir (YC20) is a super app that combines ride-hailing, food delivery, and financial services in one platform."
              buttonLabel="App store"
              link="https://apps.apple.com/dz/app/yassir/id123456789"
            />
            <ProjectCard
              name="Arbin Driver"
              image="/arbin-driver.png"
              description="Arbin Driver is the driver version of a driver-client iOS application for a ride-hailing service."
              buttonLabel="App store"
              link="https://apps.apple.com/dz/app/arbin-driver/id1471769553"
            />
            <ProjectCard
              name="Arbin"
              image="/arbin.png"
              description="Arbin is the client version of a driver-client iOS application for a ride-hailing service."
              buttonLabel="App store"
              link="https://github.com/example/enterprise-app"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="h-screen flex flex-col items-center justify-center bg-background px-6">
        <div className="relative h-screen w-full">
          <HexagonBackground
            hexagonSize={75}
            hexagonMargin={3}
            className="absolute inset-0"
          />

          <div className="relative z-10 flex items-center justify-center h-full pointer-events-none">
            <div className="text-center pointer-events-auto">
              <h2 className="text-3xl font-semibold mb-4">Get in Touch</h2>
              <Card className="max-w-md w-full bg-white shadow-lg">
                <CardContent className="p-6 space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full p-2 border rounded"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-2 border rounded"
                  />
                  <textarea
                    placeholder="Your Message"
                    className="w-full p-2 border rounded h-32"
                  />
                  <Button className="w-full">Send</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Samy Mehdid. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
