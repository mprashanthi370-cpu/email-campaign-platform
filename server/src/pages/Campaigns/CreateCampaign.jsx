import React, { useState } from "react";

import Step1Details from "./Step1Details";
import Step2Recipients from "./Step2Recipients";
import Step3Design from "./Step3Design";
import Step4Review from "./Step4Review";

const CreateCampaign = () => {
  const [step, setStep] = useState(1);

  return (
    <div>
      {step === 1 && <Step1Details next={() => setStep(2)} />}
      {step === 2 && <Step2Recipients next={() => setStep(3)} />}
      {step === 3 && <Step3Design next={() => setStep(4)} />}
      {step === 4 && <Step4Review />}
    </div>
  );
};

export default CreateCampaign;