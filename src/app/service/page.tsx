import AppDownloadSection from "@/components/AppInfo";
import { Phone } from "lucide-react";

export default function ServiceSection() {
  return (
    <section className="bg-[color:var(--bg-zinc-900)] relative min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-normal leading-tight text-balance">
              24/7 Flat Tyre Repair Service
            </h2>

            <div className="flex items-center gap-3 text-blue-600">
              <Phone className="w-6 h-6" />
              <span className="text-xl font-medium">
                Call Us : 8197 852 852
              </span>
            </div>

            <button className="bg-black hover:bg-neutral-800 text-white font-medium px-8 py-4 rounded-full transition-colors text-lg">
              Book Service
            </button>
          </div>

          {/* Right: Illustration */}
          <div className="relative aspect-square">
            <img
              src="/car-diagnostic-equipment.png"
              alt="24/7 Flat Tyre Repair Service Illustration"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="text-center space-y-6 max-w-4xl mx-auto mb-24">
          <h3 className="text-4xl md:text-5xl font-light">How do we do it?</h3>
          <p className="text-white text-lg leading-relaxed">
            Experience hassle-free bike & car flat tire puncture repair
            assistance with us! Our expert technicians swiftly respond to your
            call, equipped with state-of-the-art tools to swiftly and safely fix
            flat tires. From assessing the damage to providing on-the-spot
            repair or replacement, we ensure you're back on the road in no time.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-black rounded-3xl p-8 w-full aspect-square flex items-center justify-center">
              <img
                src="/car-diagnostic-equipment.png"
                alt="Check tyre for punctures"
                className="w-24 h-24 object-contain"
              />
            </div>
            <p className="text-white text-sm leading-relaxed">
              Check the tyre for any punctures
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-black rounded-3xl p-8 w-full aspect-square flex items-center justify-center">
              <img
                src="/car-diagnostic-equipment.png"
                alt="Fix the puncture"
                className="w-24 h-24 object-contain"
              />
            </div>
            <p className="text-white text-sm leading-relaxed">
              Fix the puncture or if any other issue
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-black rounded-3xl p-8 w-full aspect-square flex items-center justify-center">
              <img
                src="/car-diagnostic-equipment.png"
                alt="Recheck tyre pressure"
                className="w-24 h-24 object-contain"
              />
            </div>
            <p className="text-white text-sm leading-relaxed">
              Recheck the tyre for air pressure and fitting
            </p>
          </div>

          {/* Step 4 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-black rounded-3xl p-8 w-full aspect-square flex items-center justify-center">
              <img
                src="/car-diagnostic-equipment.png"
                alt="Maintenance tips"
                className="w-24 h-24 object-contain"
              />
            </div>
            <p className="text-white text-sm leading-relaxed">
              Provide maintenance tips & recommendations
            </p>
          </div>

          {/* Step 5 */}
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="bg-black rounded-3xl p-8 w-full aspect-square flex items-center justify-center">
              <img
                src="/car-diagnostic-equipment.png"
                alt="Payment options"
                className="w-24 h-24 object-contain"
              />
            </div>
            <p className="text-white text-sm leading-relaxed">
              We accept payment through online, payTM, UPI etc
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          {/* Left: Photo */}
          <div className="relative aspect-video  rounded-3xl overflow-hidden">
            <img
              src="/car-diagnostic-equipment.png"
              alt="Technicians repairing car tire"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <h3 className="text-4xl md:text-5xl font-light leading-tight text-balance mb-4">
              Car & Bike Puncture Repair Service
            </h3>
            <div className="space-y-4 text-white text-base leading-relaxed">
              <p>
                Looking for Flat Tyre Puncture nearby? Flat tyre repair or
                puncture repair is a key service in any roadside assistance
                service. Flat tyres generally happen due to punctures on the
                tubes or tyres because of nail or some sharp objects piercing
                it, valve pin issues, valve neck problems, rim bend problem etc.
                Flat tyre also occurs due to long halt of the vehicles. In all
                such cases it is important to examine the tyre and provide the
                right fix which is needed. We at ReadyAssist are highly skilled
                and experienced in doing puncture repairs of both tube &
                tubeless tyres of bikes & cars with utmost care and
                professionalism.
              </p>
              <p>
                Do not worry any more when you are stuck for doorstep car
                puncture repair, car puncture service, bike puncture repair,
                doorstep bike puncture service, car tyre repair, bike tyre
                repair, flat tyre puncture repair, etc; we will send an
                experienced puncture mechanic nearby you to help you faster.
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          {/* Left: Photo */}
          <div className="space-y-6">
            <h3 className="text-4xl md:text-5xl font-light leading-tight text-balance">
              Car & Bike Puncture Repair Service
            </h3>
            <div className="space-y-4 text-white text-base leading-relaxed">
              <p>
                Looking for Flat Tyre Puncture nearby? Flat tyre repair or
                puncture repair is a key service in any roadside assistance
                service. Flat tyres generally happen due to punctures on the
                tubes or tyres because of nail or some sharp objects piercing
                it, valve pin issues, valve neck problems, rim bend problem etc.
                Flat tyre also occurs due to long halt of the vehicles. In all
                such cases it is important to examine the tyre and provide the
                right fix which is needed. We at ReadyAssist are highly skilled
                and experienced in doing puncture repairs of both tube &
                tubeless tyres of bikes & cars with utmost care and
                professionalism.
              </p>
              <p>
                Do not worry any more when you are stuck for doorstep car
                puncture repair, car puncture service, bike puncture repair,
                doorstep bike puncture service, car tyre repair, bike tyre
                repair, flat tyre puncture repair, etc; we will send an
                experienced puncture mechanic nearby you to help you faster.
              </p>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden">
            <img
              src="/car-diagnostic-equipment.png"
              alt="Technicians repairing car tire"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      <AppDownloadSection />
    </section>
  );
}
