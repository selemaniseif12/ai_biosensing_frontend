"use client";

const stages = [
  {
    number: "01",
    title: "Dataset Expansion",
    icon: "📊",
    description:
      "Prepare the expanded 100-virus training dataset containing 120,000 samples.",
  },
  {
    number: "02",
    title: "Feature Preparation",
    icon: "⚙️",
    description:
      "Organize the numerical input features used by the classification algorithm.",
  },
  {
    number: "03",
    title: "Virus Labelling",
    icon: "🏷️",
    description:
      "Associate training examples with their corresponding virus classes.",
  },
  {
    number: "04",
    title: "Gradient Boosting",
    icon: "🌳",
    description:
      "Train an ensemble of decision trees that progressively improves predictions.",
  },
  {
    number: "05",
    title: "Independent Evaluation",
    icon: "📈",
    description:
      "Evaluate the trained model using separate test data.",
  },
  {
    number: "06",
    title: "Classification Analysis",
    icon: "🔬",
    description:
      "Examine classification performance and investigate signal characteristics.",
  },
];

const modelProgression = [
  {
    name: "V2",
    samples: "12,000",
    description: "Initial smaller-sample reference model",
    width: "10%",
    color: "#64748b",
  },
  {
    name: "V6.1",
    samples: "15,000",
    description: "Intermediate training-data investigation",
    width: "12.5%",
    color: "#2563eb",
  },
  {
    name: "V6",
    samples: "120,000",
    description: "Expanded training-data investigation",
    width: "100%",
    color: "#059669",
  },
];

function SectionTitle({ number, title, subtitle }) {
  return (
    <div className="mb-6">
      <div className="text-sm font-bold tracking-widest text-blue-700">
        {number}
      </div>

      <h2 className="mt-1 text-2xl font-bold text-gray-900">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-2 text-gray-600">{subtitle}</p>
      )}
    </div>
  );
}

export default function MLTrainingV6() {
  return (
    <main className="space-y-10 p-5 md:p-8">

      {/* INTRODUCTION */}

      <header className="rounded-2xl bg-gradient-to-r from-blue-950 to-emerald-800 p-7 text-white md:p-10">

        <div className="text-sm font-semibold uppercase tracking-widest text-blue-200">
          AI Biosensing | Machine Learning Education
        </div>

        <h1 className="mt-4 text-3xl font-bold md:text-4xl">
          VCE-100 V6: Understanding Large-Scale Machine Learning Training
        </h1>

        <p className="mt-5 max-w-4xl leading-8 text-blue-100">
          How did we expand our Gradient Boosting training
          dataset to 120,000 samples? Why does training-data
          volume matter, and how can a larger dataset help
          a machine-learning model learn more representative
          classification patterns?
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">

          <div className="rounded-xl bg-white/10 p-5">
            <div className="text-sm text-blue-200">
              Classification problem
            </div>
            <div className="mt-2 text-4xl font-bold">
              100
            </div>
            <div className="text-sm text-blue-100">
              Virus classes
            </div>
          </div>

          <div className="rounded-xl bg-white/10 p-5">
            <div className="text-sm text-blue-200">
              Training dataset
            </div>
            <div className="mt-2 text-4xl font-bold">
              120,000
            </div>
            <div className="text-sm text-blue-100">
              Samples
            </div>
          </div>

          <div className="rounded-xl bg-white/10 p-5">
            <div className="text-sm text-blue-200">
              Samples per virus
            </div>
            <div className="mt-2 text-4xl font-bold">
              1,200
            </div>
            <div className="text-sm text-blue-100">
              Training examples
            </div>
          </div>

        </div>
      </header>


      {/* SECTION 1 */}

      <section>

        <SectionTitle
          number="01 | RESEARCH OBJECTIVE"
          title="Why Did We Develop V6?"
          subtitle="Moving from an initial reference model to larger-scale training."
        />

        <div className="rounded-xl border bg-white p-6 leading-8 text-gray-700">

          <p>
            VCE-100 V6 represents the larger-sample stage
            of our AI Biosensing machine-learning research.
            It was developed to investigate how increasing
            the training dataset could influence the model's
            ability to recognize classification patterns
            associated with 100 viruses.
          </p>

          <p className="mt-4">
            Our initial V2 model used 12,000 samples.
            The subsequent V6.1 model used 15,000 samples.
            V6 expanded the training dataset to 120,000 samples.
          </p>

          <div className="mt-6 rounded-lg border-l-4 border-emerald-600 bg-emerald-50 p-5">

            <h3 className="font-bold text-emerald-900">
              Central research objective
            </h3>

            <p className="mt-2 font-medium text-emerald-900">
              Investigate whether a substantially larger
              training dataset enables the Gradient Boosting
              model to learn more representative patterns
              and improve classification performance across
              the 100-virus classification problem.
            </p>

          </div>

        </div>
      </section>


      {/* SECTION 2 */}

      <section>

        <SectionTitle
          number="02 | TRAINING DATASET"
          title="Understanding the 120,000 Training Samples"
          subtitle="How the expanded training dataset was organized."
        />

        <div className="rounded-xl border bg-white p-6">

          <div className="grid gap-5 md:grid-cols-2">

            <div className="rounded-xl bg-blue-50 p-6">

              <div className="text-sm font-semibold text-blue-800">
                TOTAL TRAINING SAMPLES
              </div>

              <div className="mt-3 text-4xl font-bold text-blue-950">
                120,000
              </div>

              <p className="mt-3 leading-7 text-blue-900">
                The expanded training dataset used in
                the V6 research investigation.
              </p>

            </div>

            <div className="rounded-xl bg-emerald-50 p-6">

              <div className="text-sm font-semibold text-emerald-800">
                SAMPLES PER VIRUS
              </div>

              <div className="mt-3 text-4xl font-bold text-emerald-950">
                1,200
              </div>

              <p className="mt-3 leading-7 text-emerald-900">
                The planned distribution across the
                100-virus training classes.
              </p>

            </div>

          </div>

          <div className="mt-6 rounded-lg bg-gray-50 p-5">

            <h3 className="font-bold text-gray-900">
              Understanding the dataset
            </h3>

            <p className="mt-3 leading-7 text-gray-700">
              The training examples are organized so
              that the model can learn numerical patterns
              associated with the different virus labels.
            </p>

            <p className="mt-3 leading-7 text-gray-700">
              A larger number of representative examples
              provides additional opportunities for the
              learning algorithm to encounter variations
              within the training data.
            </p>

          </div>

        </div>
      </section>


      {/* SECTION 3 */}

      <section>

        <SectionTitle
          number="03 | TRAINING PIPELINE"
          title="How Was the V6 Model Trained?"
          subtitle="The complete conceptual training pathway."
        />

        <div className="rounded-xl border bg-white p-6">

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {stages.map((stage) => (

              <div
                key={stage.number}
                className="rounded-xl border bg-gray-50 p-5"
              >

                <div className="flex items-center justify-between">

                  <span className="text-sm font-bold text-emerald-700">
                    STEP {stage.number}
                  </span>

                  <span className="text-2xl">
                    {stage.icon}
                  </span>

                </div>

                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  {stage.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {stage.description}
                </p>

              </div>

            ))}

          </div>

          <div className="mt-6 rounded-xl bg-blue-950 p-6 text-center text-white">

            <div className="text-sm font-semibold uppercase tracking-widest text-blue-200">
              V6 Training Pathway
            </div>

            <p className="mt-4 text-lg font-bold leading-8">
              120,000 Samples → Feature Preparation →
              Virus Labels → Gradient Boosting →
              Trained Model → Independent Evaluation
            </p>

          </div>

        </div>
      </section>


      {/* SECTION 4 */}

      <section>

        <SectionTitle
          number="04 | GRADIENT BOOSTING"
          title="How Does the V6 Gradient Boosting Model Learn?"
          subtitle="Understanding sequential decision-tree learning."
        />

        <div className="rounded-xl border bg-white p-6">

          <p className="leading-8 text-gray-700">
            Gradient Boosting builds an ensemble of
            decision trees. Each tree contributes to
            the overall prediction, with subsequent
            trees learning from the remaining errors
            or residuals of earlier predictions.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-3">

            {[
              {
                title: "Initial prediction",
                description:
                  "The first tree establishes an initial prediction.",
              },
              {
                title: "Error correction",
                description:
                  "Subsequent trees learn to reduce the remaining prediction errors.",
              },
              {
                title: "Combined model",
                description:
                  "The contributions of the trees form the final predictive model.",
              },
            ].map((item, index) => (

              <div
                key={item.title}
                className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center"
              >

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700 text-xl font-bold text-white">
                  {index + 1}
                </div>

                <h3 className="mt-4 font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-700">
                  {item.description}
                </p>

              </div>

            ))}

          </div>

          <div className="mt-6 rounded-lg bg-emerald-50 p-5">

            <h3 className="font-bold text-emerald-900">
              Why use Gradient Boosting?
            </h3>

            <p className="mt-2 leading-7 text-emerald-900">
              It provides a structured way to combine
              multiple decision trees into a predictive
              model that can learn complex relationships
              in numerical training data.
            </p>

          </div>

        </div>
      </section>


      {/* SECTION 5 */}

      <section>

        <SectionTitle
          number="05 | TRAINING PROGRESSION"
          title="From 12,000 to 120,000 Samples"
          subtitle="Understanding the progression of our VCE-100 models."
        />

        <div className="rounded-xl border bg-white p-6">

          <div className="space-y-7">

            {modelProgression.map((model) => (

              <div key={model.name}>

                <div className="mb-2 flex flex-wrap justify-between gap-2">

                  <span className="font-bold text-gray-900">
                    {model.name}: {model.samples} samples
                  </span>

                </div>

                <div className="h-6 overflow-hidden rounded-full bg-gray-200">

                  <div
                    className="h-full rounded-full"
                    style={{
                      width: model.width,
                      backgroundColor: model.color,
                    }}
                  />

                </div>

                <p className="mt-2 text-sm text-gray-600">
                  {model.description}
                </p>

              </div>

            ))}

          </div>

          <div className="mt-8 overflow-x-auto">

            <table className="w-full min-w-[500px] border-collapse text-left">

              <thead>
                <tr className="bg-blue-950 text-white">
                  <th className="p-3">Model</th>
                  <th className="p-3">Samples</th>
                  <th className="p-3">Research role</th>
                </tr>
              </thead>

              <tbody>

                <tr className="border-b">
                  <td className="p-3 font-bold">V2</td>
                  <td className="p-3">12,000</td>
                  <td className="p-3">Initial reference</td>
                </tr>

                <tr className="border-b bg-blue-50">
                  <td className="p-3 font-bold">V6.1</td>
                  <td className="p-3">15,000</td>
                  <td className="p-3">Intermediate investigation</td>
                </tr>

                <tr className="border-b bg-emerald-50">
                  <td className="p-3 font-bold">V6</td>
                  <td className="p-3">120,000</td>
                  <td className="p-3">Larger-sample investigation</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>
      </section>


      {/* SECTION 6 */}

      <section>

        <SectionTitle
          number="06 | MODEL EVALUATION"
          title="How Do We Evaluate the Model?"
          subtitle="Understanding the measurements used to assess classification performance."
        />

        <div className="grid gap-4 md:grid-cols-2">

          {[
            {
              title: "Accuracy",
              description:
                "The proportion of predictions that are correct.",
            },
            {
              title: "Precision",
              description:
                "Among predictions assigned to a class, how many were correct?",
            },
            {
              title: "Recall",
              description:
                "Among actual examples belonging to a class, how many were identified correctly?",
            },
            {
              title: "F1-score",
              description:
                "A combined measure of precision and recall.",
            },
            {
              title: "Confusion Matrix",
              description:
                "A table showing correct classifications and errors across the different classes.",
            },
            {
              title: "Independent Testing",
              description:
                "Testing the trained model with data not used during training.",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="rounded-xl border bg-white p-5"
            >

              <h3 className="text-lg font-bold text-blue-900">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* SECTION 7 */}

      <section>

        <SectionTitle
          number="07 | BIOSENSING APPLICATION"
          title="Connecting V6 to Our Patented Sensor Technology"
          subtitle="Investigating classification and expected physical signal characteristics."
        />

        <div className="rounded-xl border bg-white p-6">

          <p className="leading-8 text-gray-700">
            Our broader research objective is to investigate
            the relationship between machine-learning
            classification outputs and the frequency-noise
            characteristics expected from our patented
            sensor technology.
          </p>

          <div className="mt-6 rounded-xl bg-blue-950 p-7 text-center text-white">

            <div className="text-sm font-semibold uppercase tracking-widest text-blue-200">
              Configurable Frequency Threshold
            </div>

            <div className="mt-4 text-sm text-blue-200">
              Adjustable threshold range
            </div>

            <div className="mt-2 text-2xl font-bold md:text-3xl">
              0.1 Hz
            </div>

            <div className="my-2 text-blue-300">
              down to
            </div>

            <div className="text-2xl font-bold md:text-3xl">
              0.000000000001 Hz
            </div>

            <div className="mt-3 text-sm font-semibold text-emerald-200">
              Default setting: 0.000000000001 Hz
            </div>

          </div>

          <p className="mt-6 leading-8 text-gray-700">
            The frequency threshold can be adjusted from
            0.1 Hz down to 0.000000000001 Hz. The default
            threshold setting is 0.000000000001 Hz. This
            configurable threshold is part of the sensor
            signal settings and should be distinguished
            from machine-learning training sample counts.
          </p>

          <div className="mt-6 rounded-lg border-l-4 border-red-500 bg-red-50 p-5">

            <h3 className="font-bold text-red-900">
              Scientific validation
            </h3>

            <p className="mt-2 leading-7 text-red-900">
              A machine-learning classification result
              does not independently demonstrate physical
              virus detection.
            </p>

            <p className="mt-2 leading-7 text-red-900">
              Physical detection claims require appropriate
              sensor measurements, independent experiments,
              and reproducible validation.
            </p>

          </div>

        </div>
      </section>


     {/* SECTION 8 */}

      <section>

        <SectionTitle
          number="08 | EDUCATIONAL TAKEAWAYS"
          title="What Should Students Learn from V6?"
        />

        <div className="rounded-xl border bg-white p-6">

          <div className="space-y-4">

            {[
              "A larger representative dataset provides more training examples.",
              "The model learns from numerical features and their corresponding labels.",
              "Gradient Boosting combines multiple decision trees.",
              "Independent testing helps determine whether learned patterns generalize.",
              "Training-data quality and correct class representation remain essential.",
              "Classification performance and physical scientific validation are different things.",
            ].map((item, index) => (

              <div
                key={index}
                className="flex gap-4 rounded-lg bg-gray-50 p-4"
              >

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-800">
                  {index + 1}
                </div>

                <p className="leading-7 text-gray-700">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* CONCLUSION */}

      <footer className="rounded-2xl bg-gradient-to-r from-blue-950 to-emerald-900 p-7 text-white md:p-10">

        <div className="text-sm font-semibold uppercase tracking-widest text-emerald-200">
          Final Research Message
        </div>

        <h2 className="mt-4 text-2xl font-bold md:text-3xl">
          V6: Expanding the Learning Process
        </h2>

        <p className="mt-5 leading-8 text-emerald-100">
          V6 represents the larger-sample stage of our
          VCE-100 machine-learning investigation.
          By expanding the training dataset from
          12,000 to 120,000 samples, we investigated
          how a substantially larger volume of training
          information influenced classification results.
        </p>

        <p className="mt-4 text-lg font-semibold leading-8">
          The lesson is simple: effective machine learning
          requires representative training data, appropriate
          algorithms, and careful independent evaluation.
        </p>

        <div className="mt-7 border-t border-emerald-400/40 pt-5 text-sm text-emerald-200">
          AI Biosensing | VCE-100 Machine Learning Research
        </div>

      </footer>

    </main>
  );
}