import Image from "next/image";

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8 items-center">
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-bold">Talk to <span className="text-accent">Me!</span></h1>
          <p className="mt-4">I'd love to hear from you! Feel free to reach out via email or social media.</p>
        </div>
        <Image
          src="/PebblePeople.png"
          width={400}
          height={200}
          className="block"
          alt=""
        />
      </div>

      <div className="flex">
        <div className="flex flex-col gap-8 mt-8 flex-grow">
          <div className="mt-8 flex flex-col gap-4">
            <label className="font-medium">What's your name?</label>
            <input type="text" placeholder="Enter your name" className="border border-gray-300 rounded-md p-2 w-full max-w-xs" />
          </div>

          <div className="mt-8 flex flex-col gap-4">
            <label className="font-medium">What's your email address?</label>
            <input type="email" placeholder="Enter your email address" className="border border-gray-300 rounded-md p-2 w-full max-w-xs" />
          </div>

          <div className="mt-8 flex flex-col gap-4">
            <label className="font-medium">What's your question?</label>
            <textarea placeholder="Enter your message here" className="border border-gray-300 rounded-md p-2 w-full max-w-xs h-32" />
          </div>
        </div>
        <Image
            src="/BigShoe.png"
            width={200}
            height={200}
            className="object-contain sm:block"
            alt=""
          />
      </div>
    </div>
  )

}