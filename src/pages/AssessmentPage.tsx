import { SelfAssessmentTool } from '../components/features/SelfAssessmentTool';

export function AssessmentPage() {
    return (
        <div className="container mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-8">
            <SelfAssessmentTool />
        </div>
    );
}
