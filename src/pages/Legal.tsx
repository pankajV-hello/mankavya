import { BRAND } from '../config'

export function PrivacyPolicy() {
  return (
    <div className="animate-fade-in">
      <section className="bg-parchment border-b border-parchment-border">
        <div className="section-container-sm py-12">
          <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-3">Legal</p>
          <h1 className="font-display text-3xl text-charcoal">Privacy Policy</h1>
          <p className="font-sans text-sm text-muted mt-2">Last updated: November 2026 · Version 1.0</p>
        </div>
      </section>
      <section className="section-container-sm py-10">
        <div className="prose max-w-none font-serif text-muted space-y-6">
          <p className="text-sm text-burgundy bg-burgundy/5 border border-burgundy/20 p-4">
            <strong>Note:</strong> This is a draft policy for pilot purposes only. It should be reviewed and approved by a qualified legal professional before the commercial launch of this platform.
          </p>
          <h2 className="font-display text-xl text-charcoal">What information we collect</h2>
          <p>We collect your name, pen name, email address, username and password when you register. We also collect optional profile information such as your city, country, biography and preferred writing language. We store the poetry you write on our platform, along with the metadata associated with it.</p>
          <h2 className="font-display text-xl text-charcoal">How we use your information</h2>
          <p>We use your personal information only to operate this platform — to allow you to log in, to send you notifications about your submissions and to contact you regarding anthology selection. We do not sell your personal information to any third party. We do not use it for advertising.</p>
          <h2 className="font-display text-xl text-charcoal">Your unpublished poetry</h2>
          <p>Your unpublished poems are private. They are not visible to other users, search engines or any third party. Access to unpublished content is restricted to you and authorised editorial staff, who access it only for the purpose of reviewing your submission.</p>
          <h2 className="font-display text-xl text-charcoal">Your rights</h2>
          <p>You have the right to access, correct or delete your personal information at any time. You may request an export of all your data, including your poems, through your account settings or by writing to us at hello@{BRAND.domain}.</p>
          <h2 className="font-display text-xl text-charcoal">Contact</h2>
          <p>For any privacy-related enquiries, write to us at hello@{BRAND.domain}.</p>
        </div>
      </section>
    </div>
  )
}

export function TermsAndConditions() {
  return (
    <div className="animate-fade-in">
      <section className="bg-parchment border-b border-parchment-border">
        <div className="section-container-sm py-12">
          <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-3">Legal</p>
          <h1 className="font-display text-3xl text-charcoal">Terms and Conditions</h1>
          <p className="font-sans text-sm text-muted mt-2">Last updated: November 2026 · Version 1.0</p>
        </div>
      </section>
      <section className="section-container-sm py-10">
        <div className="prose max-w-none font-serif text-muted space-y-6">
          <p className="text-sm text-burgundy bg-burgundy/5 border border-burgundy/20 p-4">
            <strong>Note:</strong> This is a draft for pilot purposes only and must be reviewed by a qualified legal professional before commercial launch.
          </p>
          <h2 className="font-display text-xl text-charcoal">Your copyright</h2>
          <p>You retain full copyright ownership of all original poetry you submit to this platform. By registering, you do not transfer any intellectual property rights to {BRAND.name} or its operators. Any publishing arrangement requires a separate, explicit written agreement.</p>
          <h2 className="font-display text-xl text-charcoal">Acceptable use</h2>
          <p>You agree to submit only original work for which you hold the copyright. You agree not to submit content that is plagiarised, that infringes the rights of others, or that is intentionally harmful. You agree to treat other members of this community with respect.</p>
          <h2 className="font-display text-xl text-charcoal">Platform permissions</h2>
          <p>By storing your poetry on this platform, you grant {BRAND.name} a limited, non-exclusive licence to store your content for the purpose of providing this service. This licence does not permit publication, distribution or commercial use of your work without your explicit written consent.</p>
          <h2 className="font-display text-xl text-charcoal">Account suspension</h2>
          <p>We reserve the right to suspend or terminate accounts that violate these terms, that engage in abusive behaviour towards editors or other community members, or that intentionally circumvent the privacy or security systems of this platform.</p>
        </div>
      </section>
    </div>
  )
}

export function CopyrightPolicy() {
  return (
    <div className="animate-fade-in">
      <section className="bg-parchment border-b border-parchment-border">
        <div className="section-container-sm py-12">
          <p className="font-sans text-xs font-semibold text-burgundy uppercase tracking-[0.2em] mb-3">Legal</p>
          <h1 className="font-display text-3xl text-charcoal">Copyright and Publishing Policy</h1>
        </div>
      </section>
      <section className="section-container-sm py-10">
        <div className="prose max-w-none font-serif text-muted space-y-6">
          <h2 className="font-display text-xl text-charcoal">Your work is yours</h2>
          <p>The fundamental principle of this platform is that the poet is the author and the copyright owner of their work. This principle is non-negotiable. It is built into our registration process, our data systems and our publishing agreements.</p>
          <h2 className="font-display text-xl text-charcoal">The permissions framework</h2>
          <p>Different activities require different levels of permission. Each is requested separately and must be explicitly granted:</p>
          <ol className="list-decimal pl-6 space-y-2 font-sans text-sm">
            <li>Storing and privately reviewing your poetry — granted at registration</li>
            <li>Sharing a poem with an approved critique group — requested when you opt in to critique</li>
            <li>Publishing a poem on the public website — requested per poem</li>
            <li>Including a poem in a printed or digital anthology — requested per anthology, per poem</li>
            <li>Recording, reciting, singing or performing a poem — requires a separate agreement</li>
            <li>Commercial licensing and other adaptations — requires a separate agreement</li>
          </ol>
          <h2 className="font-display text-xl text-charcoal">Royalty framework</h2>
          <p>When a poem is included in a commercially published anthology, the poet receives up to 98% of the agreed distributable royalty pool, after deducting printing costs, retailer commissions, applicable taxes, and payment processing fees. {BRAND.name} retains 2% as a platform contribution.</p>
        </div>
      </section>
    </div>
  )
}
