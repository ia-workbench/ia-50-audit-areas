import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { orgTypes, grantVolumes } from '../data/faq';

export default function DemoRequestPage() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = () => {
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-16rem)] bg-navy-50 py-12 sm:py-20">
        <Container size="sm">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-navy-600 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>

          {submitted ? (
            <Card className="text-center py-12">
              <CheckCircle className="mx-auto h-12 w-12 text-accent-500" aria-hidden="true" />
              <h1 className="mt-4 text-2xl font-bold text-navy-900">Thank you!</h1>
              <p className="mt-2 text-navy-600">
                We&apos;ve received your demo request. Our team will reach out within one
                business day.
              </p>
              <Link to="/" className="mt-6 inline-block">
                <Button variant="primary">Return Home</Button>
              </Link>
            </Card>
          ) : (
            <>
              <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                  Request a Demo
                </h1>
                <p className="mt-3 text-navy-600">
                  Tell us about your organization and we&apos;ll schedule a personalized walkthrough.
                </p>
              </div>

              <Card>
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-navy-700">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        {...register('name', { required: 'Name is required' })}
                        className="mt-1.5 w-full rounded-lg border border-navy-200 px-4 py-2.5 text-navy-900 placeholder:text-navy-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                        placeholder="Jane Smith"
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600" role="alert">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-navy-700">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Enter a valid email address',
                          },
                        })}
                        className="mt-1.5 w-full rounded-lg border border-navy-200 px-4 py-2.5 text-navy-900 placeholder:text-navy-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                        placeholder="jane@organization.org"
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600" role="alert">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="orgName" className="block text-sm font-medium text-navy-700">
                      Organization Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="orgName"
                      type="text"
                      {...register('orgName', { required: 'Organization name is required' })}
                      className="mt-1.5 w-full rounded-lg border border-navy-200 px-4 py-2.5 text-navy-900 placeholder:text-navy-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                      placeholder="Community Foundation of Greater Metro"
                    />
                    {errors.orgName && (
                      <p className="mt-1 text-sm text-red-600" role="alert">
                        {errors.orgName.message}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="orgType" className="block text-sm font-medium text-navy-700">
                        Organization Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="orgType"
                        {...register('orgType', { required: 'Please select an organization type' })}
                        className="mt-1.5 w-full rounded-lg border border-navy-200 px-4 py-2.5 text-navy-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select type
                        </option>
                        {orgTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.orgType && (
                        <p className="mt-1 text-sm text-red-600" role="alert">
                          {errors.orgType.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="grantVolume" className="block text-sm font-medium text-navy-700">
                        Annual Grant Volume <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="grantVolume"
                        {...register('grantVolume', { required: 'Please select grant volume' })}
                        className="mt-1.5 w-full rounded-lg border border-navy-200 px-4 py-2.5 text-navy-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select volume
                        </option>
                        {grantVolumes.map((volume) => (
                          <option key={volume} value={volume}>
                            {volume}
                          </option>
                        ))}
                      </select>
                      {errors.grantVolume && (
                        <p className="mt-1 text-sm text-red-600" role="alert">
                          {errors.grantVolume.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-navy-700">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      {...register('message')}
                      className="mt-1.5 w-full resize-y rounded-lg border border-navy-200 px-4 py-2.5 text-navy-900 placeholder:text-navy-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                      placeholder="Tell us about your grant programs and what you're looking to solve..."
                    />
                  </div>

                  <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>
                    Submit Request
                  </Button>
                </form>
              </Card>
            </>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
