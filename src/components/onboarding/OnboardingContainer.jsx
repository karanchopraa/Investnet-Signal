import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import PhoneEntry from './PhoneEntry';
import CryptoGen from './CryptoGen';
import PinBiometrics from './PinBiometrics';
import IncognitoSetup from './IncognitoSetup';

export default function OnboardingContainer() {
    const [currentStep, setCurrentStep] = useState(1);

    const handleNext = () => {
        setCurrentStep((prev) => prev + 1);
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <PhoneEntry onNext={handleNext} />;
            case 2:
                return <CryptoGen onNext={handleNext} />;
            case 3:
                return <PinBiometrics onNext={handleNext} />;
            case 4:
                return <IncognitoSetup />;
            default:
                return <PhoneEntry onNext={handleNext} />;
        }
    };

    return (
        <div className="min-h-screen bg-white max-w-md mx-auto relative shadow-2xl overflow-hidden border-x border-gray-100 flex flex-col">
            <div className="flex-1 pt-12">
                {renderStep()}
            </div>

            <div className="py-6 text-center border-t border-gray-100 bg-gray-50/50">
                <div className="flex items-center justify-center gap-2 text-signal-blue opacity-80">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Safe & Secure</span>
                </div>
            </div>
        </div>
    );
}
