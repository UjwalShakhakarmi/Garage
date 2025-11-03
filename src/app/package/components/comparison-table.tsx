"use client";

export default function ComparisonTable() {
  const features = [
    {
      name: "Validity",
      premium: "365 days",
      pro: "365 days",
      basic: "365 days",
    },
    {
      name: "Number of Service Per Year",
      premium: "Unlimited",
      pro: "5",
      basic: "3",
    },
    {
      name: "Accidental Towing",
      premium: "Up to 250 kms",
      pro: "Up to 50 kms",
      basic: false,
    },
    {
      name: "Flat Tyre (Tube)",
      premium: true,
      pro: true,
      basic: true,
    },
    {
      name: "Flat Tyre (Tubeless)",
      premium: true,
      pro: true,
      basic: true,
    },
  ];

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Overview</h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-4 px-6 font-semibold text-gray-900">
                Features
              </th>
              <th className="text-center py-4 px-6 font-semibold text-gray-900">
                Bike Premium
              </th>
              <th className="text-center py-4 px-6 font-semibold text-gray-900">
                Bike Pro
              </th>
              <th className="text-center py-4 px-6 font-semibold text-gray-900">
                Bike Basic
              </th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, index) => (
              <tr
                key={index}
                className="table-row border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-6 text-gray-700 font-medium">
                  {feature.name}
                </td>
                <td className="py-4 px-6 text-center text-gray-900">
                  {typeof feature.premium === "boolean" ? (
                    feature.premium ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-indigo-600 rounded-full">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    ) : (
                      <span className="text-red-500 text-xl">✕</span>
                    )
                  ) : (
                    feature.premium
                  )}
                </td>
                <td className="py-4 px-6 text-center text-gray-900">
                  {typeof feature.pro === "boolean" ? (
                    feature.pro ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-indigo-600 rounded-full">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    ) : (
                      <span className="text-red-500 text-xl">✕</span>
                    )
                  ) : (
                    feature.pro
                  )}
                </td>
                <td className="py-4 px-6 text-center text-gray-900">
                  {typeof feature.basic === "boolean" ? (
                    feature.basic ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-indigo-600 rounded-full">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    ) : (
                      <span className="text-red-500 text-xl">✕</span>
                    )
                  ) : (
                    feature.basic
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
