"use client";

const trainingStages = [
  {
    number: "01",
    title: "Data Generation",
    description:
      "Prepare sensor-related training examples representing the 100-virus classification problem.",
    icon: "📊",
  },
  {
    number: "02",
    title: "Feature Preparation",
    description:
      "Organize numerical input features so the algorithm can learn relationships within the data.",
    icon: "⚙️",
  },
  {
    number: "03",
    title: "Virus Labelling",
    description:
      "Associate each training example with its corresponding virus classification.",
    icon: "🏷️",
  },
  {
    number: "04",
    title: "Dataset Preparation",
    description:
      "Prepare the 12,000 examples used in the initial V2 training experiment.",
    icon: "🗂️",
  },
  {
    number: "05",
    title: "Gradient Boosting",
    description:
      "Train a sequence of decision trees that progressively improve the combined predictions.",
    icon: "🌳",
  },
  {
    number: "06",
    title: "Model Evaluation",
    description:
      "Evaluate predictions using independent test data and examine classification performance.",
    icon: "📈",
  },
];

const sampleModels = [
  {
    name: "V2",
    samples: "12,000",
    width: "10%",
    description: "Initial smaller-sample reference model",
    color: "#64748b",
  },
  {
    name: "V6.1",
    samples: "15,000",
    width: "12.5%",
    description: "Intermediate training-data investigation",
    color: "#2563eb",
  },
  {
    name: "V6",
    samples: "120,000",
    width: "100%",
    description: "Larger training-data investigation",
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

function TrainingTree({ number, title, description }) {
  return (
    <div className="rounded-xl border border-blue-200 bg-white p-4 text-center shadow-sm">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-800">
        {number}
      </div>

      <h4 className="mt-3 font-bold text-gray-900">{title}</h4>

      <div className="my-3 text-2xl text-blue-600">
        ↓
      </div>

      <p className="text-sm leading-6 text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default function MLTrainingV2() {
  return (
    <main className="space-y-10 p-5 md:p-8">

      {/* PAGE INTRODUCTION */}

      <header className="rounded-2xl bg-gradient-to-r from-blue-950 to-blue-700 p-7 text-white md:p-10">

        <div className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-200">
          AI Biosensing | Machine Learning Education
        </div>

        <h1 className="text-3xl font-bold md:text-4xl">
          VCE-100 V2: Understanding Machine Learning Training
        </h1>

        <p className="mt-5 max-w-4xl text-base leading-8 text-blue-100">
          How did we train our initial 100-virus classification
          model? Why did we start with 12,000 training samples?
          How does Gradient Boosting learn, and why did we
          subsequently investigate larger training datasets?
        </p>

        <div className="mt-7 grid gap-4 sm:grid-cols-3">

          <div className="rounded-xl bg-white/10 p-4">
            <div className="text-sm text-blue-200">
              Classification problem
            </div>
            <div className="mt-1 text-3xl font-bold">
              100
            </div>
            <div className="text-sm text-blue-100">
              Viruses
            </div>
          </div>

          <div className="rounded-xl bg-white/10 p-4">
            <div className="text-sm text-blue-200">
              Initial training dataset
            </div>
            <div className="mt-1 text-3xl font-bold">
              12,000
            </div>
            <div className="text-sm text-blue-100">
              Samples
            </div>
          </div>

          <div className="rounded-xl bg-white/10 p-4">
            <div className="text-sm text-blue-200">
              Learning algorithm
            </div>
            <div className="mt-1 text-2xl font-bold">
              Gradient
              <br />
              Boosting
            </div>
          </div>

        </div>
      </header>


      {/* SECTION 1 */}

      <section>

        <SectionTitle
          number="01 | INTRODUCTION"
          title="Why Did We Develop V2?"
          subtitle="Understanding the starting point of our research."
        />

        <div className="rounded-xl border bg-white p-6 leading-8 text-gray-700">

          <p>
            The VCE-100 V2 model was developed as an initial
            machine-learning reference model for our AI Biosensing
            research.
          </p>

          <p className="mt-4">
            Its purpose was to investigate how a machine-learning
            algorithm could learn patterns from sensor-related
            data and classify examples associated with 100
            different viruses.
          </p>

          <p className="mt-4">
            We deliberately started with a smaller training
            dataset of 12,000 samples. This gave us a reference
            point for investigating what happens when the
            amount of training information is increased.
          </p>

          <div className="mt-6 rounded-lg border-l-4 border-blue-600 bg-blue-50 p-5">
            <h3 className="font-bold text-blue-900">
              Our central research question
            </h3>

            <p className="mt-2 font-medium text-blue-900">
              How does increasing the number of training samples
              influence the model's ability to classify all
              100 viruses and recognize signal patterns
              associated with our patented sensor technology?
            </p>
          </div>

        </div>
      </section>


      {/* SECTION 2 */}

      <section>

        <SectionTitle
          number="02 | TRAINING PROCESS"
          title="How Was the V2 Model Trained?"
          subtitle="The journey from raw training information to a machine-learning model."
        />

        <div className="rounded-xl border bg-white p-6">

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {trainingStages.map((stage) => (

              <div
                key={stage.number}
                className="rounded-xl border border-gray-200 bg-gray-50 p-5"
              >

                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-700">
                    STEP {stage.number}
                  </span>

                  <span className="text-2xl">
                    {stage.icon}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  {stage.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  {stage.description}
                </p>

              </div>

            ))}

          </div>

          <div className="mt-6 rounded-lg bg-blue-950 p-5 text-center text-white">

            <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
              Complete training pathway
            </p>

            <p className="mt-3 text-lg font-bold leading-8">
              Sensor-related Data → Features → Labels →
              Training Dataset → Gradient Boosting →
              Trained Model → Evaluation
            </p>

          </div>

        </div>
      </section>


      {/* SECTION 3 */}

      <section>

        <SectionTitle
          number="03 | GRADIENT BOOSTING"
          title="How Does Gradient Boosting Work?"
          subtitle="Understanding how multiple decision trees work together."
        />

        <div className="rounded-xl border bg-white p-6">

          <p className="leading-8 text-gray-700">
            Gradient Boosting is a machine-learning method
            that combines multiple decision trees to create
            a stronger predictive model.
          </p>

          <p className="mt-3 leading-8 text-gray-700">
            Instead of depending on one decision tree, the
            algorithm builds trees sequentially. Each new
            tree contributes to correcting errors or improving
            the predictions made by the existing ensemble.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-3">

            <TrainingTree
              number="1"
              title="First Tree"
              description="Creates an initial prediction from the training information."
            />

            <TrainingTree
              number="2"
              title="Second Tree"
              description="Learns from remaining prediction errors and adds corrections."
            />

            <TrainingTree
              number="3"
              title="Additional Trees"
              description="Continue improving the combined prediction."
            />

          </div>

          <div className="mt-6 flex flex-col items-center">

            <div className="text-3xl font-bold text-blue-600">
              ↓
            </div>

            <div className="w-full max-w-xl rounded-xl bg-blue-900 p-6 text-center text-white">

              <div className="text-sm uppercase tracking-widest text-blue-200">
                Combined prediction
              </div>

              <h3 className="mt-2 text-xl font-bold">
                Gradient Boosting Model
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100">
                The contributions of the decision trees
                are combined to produce the final prediction.
              </p>

            </div>

          </div>

          <div className="mt-6 rounded-lg bg-amber-50 p-5">

            <h3 className="font-bold text-amber-900">
              Simple explanation
            </h3>

            <p className="mt-2 leading-7 text-amber-900">
              Imagine several students solving the same
              problem. The first student makes an attempt.
              The next student studies what was incorrect
              and improves the answer. Further students
              continue refining it.
            </p>

            <p className="mt-2 leading-7 text-amber-900">
              Gradient Boosting follows a similar principle:
              successive decision trees work together to
              improve the overall prediction.
            </p>

          </div>

        </div>
      </section>


      {/* SECTION 4 */}

      <section>

        <SectionTitle
          number="04 | TRAINING DATA"
          title="Why Did We Increase the Training Samples?"
          subtitle="Our research progression from 12,000 to 120,000 samples."
        />

        <div className="rounded-xl border bg-white p-6">

          <p className="mb-6 leading-8 text-gray-700">
            A machine-learning model learns from the examples
            provided during training. If the examples do not
            adequately represent the variations in the problem,
            the model may struggle to learn reliable patterns.
          </p>

          <div className="space-y-7">

            {sampleModels.map((model) => (

              <div key={model.name}>

                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">

                  <span className="font-bold text-gray-900">
                    {model.name}
                  </span>

                  <span className="text-lg font-bold text-gray-800">
                    {model.samples} samples
                  </span>

                </div>

                <div className="h-5 overflow-hidden rounded-full bg-gray-200">

                  <div
                    className="h-full rounded-full transition-all"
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

          <div className="mt-8 grid gap-4 md:grid-cols-3">

            <div className="rounded-xl bg-gray-100 p-5">

              <h3 className="text-lg font-bold text-gray-800">
                V2
              </h3>

              <div className="mt-2 text-3xl font-bold">
                12,000
              </div>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                Initial smaller-sample reference model.
              </p>

            </div>

            <div className="rounded-xl bg-blue-50 p-5">

              <h3 className="text-lg font-bold text-blue-800">
                V6.1
              </h3>

              <div className="mt-2 text-3xl font-bold text-blue-800">
                15,000
              </div>

              <p className="mt-3 text-sm leading-6 text-blue-800">
                Intermediate model. Our reported observations
                showed substantial improvement in classified
                signal patterns.
              </p>

            </div>

            <div className="rounded-xl bg-green-50 p-5">

              <h3 className="text-lg font-bold text-green-800">
                V6
              </h3>

              <div className="mt-2 text-3xl font-bold text-green-800">
                120,000
              </div>

              <p className="mt-3 text-sm leading-6 text-green-800">
                Larger training dataset. Further improvements
                were observed in the classified signals.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* SECTION 5 */}

      <section>

        <SectionTitle
          number="05 | UNDERSTANDING THE CONCEPT"
          title="Why Can More Training Samples Help?"
          subtitle="An everyday example for students who are new to machine learning."
        />

        <div className="rounded-xl border bg-white p-6">

          <div className="grid gap-5 md:grid-cols-2">

            <div className="rounded-xl border border-orange-200 bg-orange-50 p-6">

              <div className="text-3xl">
                📚
              </div>

              <h3 className="mt-3 text-xl font-bold text-orange-900">
                Learning with fewer examples
              </h3>

              <p className="mt-3 leading-7 text-orange-900">
                Imagine a student learning to recognize
                100 different objects but seeing only a
                limited number of examples.
              </p>

              <p className="mt-3 leading-7 text-orange-900">
                The student may recognize some objects
                but struggle with unfamiliar variations.
              </p>

            </div>

            <div className="rounded-xl border border-green-200 bg-green-50 p-6">

              <div className="text-3xl">
                🎓
              </div>

              <h3 className="mt-3 text-xl font-bold text-green-900">
                Learning with more examples
              </h3>

              <p className="mt-3 leading-7 text-green-900">
                Now imagine providing the student with
                many more representative examples of
                each object.
              </p>

              <p className="mt-3 leading-7 text-green-900">
                The student has more opportunities
                to learn different patterns and variations.
              </p>

            </div>

          </div>

          <div className="mt-6 rounded-lg bg-blue-50 p-5">

            <h3 className="font-bold text-blue-900">
              The machine-learning lesson
            </h3>

            <p className="mt-2 leading-7 text-blue-900">
              More representative training samples can
              help a model learn a wider range of patterns
              and improve its ability to classify new data.
            </p>

            <p className="mt-2 font-semibold leading-7 text-blue-900">
              However, sample quantity is not everything.
              Data quality, correct labels, representation
              of all classes, and independent evaluation
              are equally important.
            </p>

          </div>

        </div>
      </section>


      {/* SECTION 6 */}

      <section>

        <SectionTitle
          number="06 | BIOSENSING RESEARCH"
          title="Connecting Machine Learning to Our Patented Sensor Technology"
          subtitle="Why classification performance matters in AI Biosensing."
        />

        <div className="rounded-xl border bg-white p-6">

          <p className="leading-8 text-gray-700">
            Our broader research objective is to investigate
            whether machine-learning classification can
            recognize signal characteristics associated
            with the expected frequency-noise behaviour
            of our patented sensor technology.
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
              Scientific interpretation and limitations
            </h3>

            <p className="mt-2 leading-7 text-red-900">
              Machine-learning predictions and simulated
              classifications do not independently establish
              physical virus detection.
            </p>

            <p className="mt-2 leading-7 text-red-900">
              Demonstrating physical detection requires
              appropriate experimental sensor measurements,
              independent validation, and reproducible
              scientific evidence.
            </p>

          </div>

        </div>
      </section>


      {/* SECTION 7 */}

      <section>

        <SectionTitle
          number="07 | EDUCATIONAL CONCLUSION"
          title="What Should Students Learn from V2?"
        />

        <div className="rounded-xl border bg-white p-6">

          <div className="space-y-4">

            {[
              [
                "Training data matters",
                "A model learns from the examples supplied during training.",
              ],
              [
                "Sample quantity matters",
                "A limited dataset may not represent all the variations a model needs to recognize.",
              ],
              [
                "Gradient Boosting learns progressively",
                "Multiple decision trees work together to improve predictions.",
              ],
              [
                "Independent evaluation matters",
                "A model must be tested using data that was not used to train it.",
              ],
              [
                "Data quality matters",
                "More samples are useful when they are representative, correctly labelled, and appropriately distributed.",
              ],
              [
                "Scientific validation matters",
                "Predictions must be compared with appropriate physical measurements and experimental evidence.",
              ],
            ].map(([title, description], index) => (

              <div
                key={title}
                className="flex gap-4 rounded-lg bg-gray-50 p-4"
              >

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-800">
                  {index + 1}
                </div>

                <div>

                  <h3 className="font-bold text-gray-900">
                    {title}
                  </h3>

                  <p className="mt-1 text-sm leading-7 text-gray-600">
                    {description}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* FINAL MESSAGE */}

      <footer className="rounded-2xl bg-gradient-to-r from-blue-950 to-blue-800 p-7 text-white md:p-10">

        <div className="text-sm font-semibold uppercase tracking-widest text-blue-200">
          Final Research Message
        </div>

        <h2 className="mt-3 text-2xl font-bold md:text-3xl">
          V2: The Starting Point of Our Training Investigation
        </h2>

        <p className="mt-5 leading-8 text-blue-100">

          V2 established our initial smaller-sample
          reference model using 12,000 training examples.
          The subsequent V6.1 and V6 investigations
          expanded the training datasets to 15,000
          and 120,000 samples.

        </p>

        <p className="mt-4 text-lg font-semibold leading-8 text-white">

          The central lesson is that machine-learning
          performance depends on the quality,
          representativeness, and quantity of the
          information from which a model learns.

        </p>

        <div className="mt-7 border-t border-blue-400/40 pt-5 text-sm text-blue-200">
          AI Biosensing | VCE-100 Machine Learning Research
        </div>

      </footer>

    </main>
  );
}