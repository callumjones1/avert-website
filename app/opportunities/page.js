import Link from 'next/link'

export const metadata = {
  title: 'Opportunities — AVERT Research Network',
  description: 'Research funding, PhD scholarships, grants, and job postings through the AVERT Research Network.',
}

export default function OpportunitiesPage() {
  return (
    <>
      <div className="bg-[#0c7c59] text-white py-14 px-6">
        <div className="max-w-site mx-auto">
          <h1 className="type-h1 mb-3">Opportunities</h1>
          <div className="w-12 h-0.5 bg-white/40 mb-4" />
          <p className="type-lead text-white/80 max-w-2xl">
            Research funding, PhD scholarships, grants, and job postings relevant to the AVERT Research Network community.
          </p>
        </div>
      </div>

      <div className="max-w-site mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <p className="text-[#2d2d2d] leading-relaxed mb-10">
              AVERT shares relevant research funding calls, PhD scholarships, grants, and job opportunities with our network members as they arise. Subscribe to our newsletter to receive updates directly to your inbox.
            </p>

            <div className="mb-6">
              <h2 className="type-h3 text-[#1a1a1a] mb-2">Current Opportunities</h2>
              <div className="w-12 h-0.5 bg-[#0c7c59] mb-6" />
            </div>

            <div id="christchurch-call-research" className="border border-[#e2e2dc] bg-[#f7f7f5] p-8 mb-6 scroll-mt-24">
              <p className="type-label text-[#0c7c59] font-sans mb-2">Call for Research Proposals</p>
              <h3 className="type-h3 text-[#1a1a1a] mb-2">
                Christchurch Call Foundation: Advancing Research on Misogyny, Online Exploitation, and Violent Extremism
              </h3>
              <p className="type-small text-[#5a5a5a] font-sans mb-4">
                Christchurch Call Foundation &middot; US$70,000 for an eight-month research partnership &middot; Expected to commence March 2027 &middot; <strong className="text-[#1a1a1a]">Applications close 23:59 UTC, 29 January 2027</strong>
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                The Christchurch Call Foundation is inviting proposals for a new research partnership exploring how misogyny and gender shape recruitment, coercion, and exploitation in emerging online environments associated with violent extremism. The project will focus on nihilistic violent extremism and sadistic online exploitation, examining how these harms intersect with online child safety and technology-facilitated gender-based violence.
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                While awareness of these threats is growing, significant gaps remain in understanding how gender influences people&rsquo;s experiences of recruitment, exploitation, and participation in harm, particularly among children and young people. The research will examine these dynamics across online platforms and explore how existing prevention and response efforts could be strengthened. Findings will inform practical recommendations and guidance for technology companies, governments, child-protection organisations, and civil society. The Foundation will lead the project in collaboration with the selected research partner(s), with engagement with technology companies a particular priority.
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                Applications are welcome from universities, research institutes, civil society organisations, and other organisations with relevant expertise in digital harms research and cross-sector collaboration. Organisations may apply individually or as part of a joint proposal, provided they can collectively deliver the full scope of work. The opportunity is open globally, with preference given to organisations involved in the Christchurch Call Community.
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                Questions should be sent to <a href="mailto:mischa@christchurchcall.org" className="text-[#0c7c59] hover:underline">mischa@christchurchcall.org</a> by 15 January 2027. Submit proposals to <a href="mailto:info@christchurchcall.org?subject=Advancing%20research%20on%20misogyny%20and%20violent%20extremism" className="text-[#0c7c59] hover:underline">info@christchurchcall.org</a> with the subject line &ldquo;Advancing research on misogyny and violent extremism&rdquo;.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.christchurchcall.org/api/media/file/Call%20for%20proposals%20-%20Misogyny%20and%20NVE%20(PFD).pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-caption inline-block bg-[#0c7c59] text-white hover:bg-[#0a6b4d] px-4 py-2 font-semibold uppercase tracking-wide transition-colors font-sans"
                >
                  Full Call for Proposals (PDF) →
                </a>
                <a
                  href="https://www.christchurchcall.org/news/christchurch-call-foundation-seeks-research-partners-to-advance-research-into-misogyny-online-exploitation-and-violent-extremism"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-caption inline-block border border-[#0c7c59] text-[#0c7c59] hover:bg-[#0c7c59] hover:text-white px-4 py-2 font-semibold uppercase tracking-wide transition-colors font-sans"
                >
                  Christchurch Call Announcement →
                </a>
              </div>
            </div>

            <div className="border border-[#e2e2dc] bg-[#f7f7f5] p-8">
              <img
                src="/images/griffith-university-logo.png"
                alt="Griffith University"
                className="h-14 w-auto mb-4"
              />
              <p className="type-label text-[#0c7c59] font-sans mb-2">PhD Scholarship</p>
              <h3 className="type-h3 text-[#1a1a1a] mb-2">
                Understanding and Addressing Anti-Government and Sovereign Citizen Extremism in Australia
              </h3>
              <p className="type-small text-[#5a5a5a] font-sans mb-4">
                Griffith University &middot; $20,000/yr top-up scholarship &middot; Expressions of Interest close Friday 16 October 2026 &middot; Position starts February 2027
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                As part of an ONI grant led by Dr Keiran Hardy with Professor Tina Murphy (both Griffith University; Tina is a member of the AVERT Steering Committee), a top-up scholarship is available for a new PhD student to study sovereign citizen and anti-government extremism. The research will involve analysing body-worn camera footage from the Queensland Police Service, conducting a national survey, and reviewing correspondence sent by sovereign citizens to the police commissioner and police leadership — though there is flexibility in the specific topic a candidate wants to pursue.
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                The $20,000/yr top-up brings the total stipend to $55,656 per year (tax free) at current rates, on top of the standard PhD stipend, which should minimise the amount of sessional work a candidate needs to take on. Griffith's School of Criminology and Criminal Justice also provides $4,500 for HDR research costs, training, and conference travel. Candidates would ideally be resident in Queensland, though an especially strong remote candidate would be considered.
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                This EOI is not the full Griffith PhD application — that comes later. It is Griffith's internal process for lining up a ring-fenced scholarship ahead of the coming round. The EOI (submitted by email) requires: a statement addressing your suitability for the project/scholarship and why you're interested; evidence that you have completed a program with the required grades (e.g. academic transcript), with a brief discussion of that program's research component; a CV using the Griffith CV template; contact details for two referees who can comment on your suitability for PhD-level study; and evidence of Australian citizenship, permanent residency, or New Zealand Special Category Visa status.
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                If any AVERT members know great honours students finishing up this year (or recently finished) who might be interested, please point them this way. Prospective candidates are also very welcome to reach out informally before submitting a formal EOI.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.griffith.edu.au/research-study/scholarships/understanding-and-addressing-anti-government-and-sovereign-citizen-extremism-in-australia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-caption inline-block bg-[#0c7c59] text-white hover:bg-[#0a6b4d] px-4 py-2 font-semibold uppercase tracking-wide transition-colors font-sans"
                >
                  Scholarship Details →
                </a>
                <a
                  href="mailto:k.hardy@griffith.edu.au"
                  className="type-caption inline-block border border-[#0c7c59] text-[#0c7c59] hover:bg-[#0c7c59] hover:text-white px-4 py-2 font-semibold uppercase tracking-wide transition-colors font-sans"
                >
                  Contact Dr Keiran Hardy →
                </a>
              </div>
            </div>

            <div className="border border-[#e2e2dc] bg-[#f7f7f5] p-8 mt-6">
              <p className="type-label text-[#0c7c59] font-sans mb-2">Survey Invitation</p>
              <h3 className="type-h3 text-[#1a1a1a] mb-2">
                Evaluating Risk: Comparing Ethics Review Boards&rsquo; and Researchers&rsquo; Perception and Understanding of the Risk of Online Violent Extremism Research
              </h3>
              <p className="type-small text-[#5a5a5a] font-sans mb-4">
                University of Southampton, University of Liverpool &amp; University of Ottawa &middot; Approx. 45 minutes &middot; Open to OVE researchers based in the UK, US, Australia, Canada, New Zealand &amp; Ireland
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                Dr Ashton Kingdon (University of Southampton), Dr Nicola Mathieson (University of Liverpool), and Dr Audrey Gagnon (University of Ottawa) are running the second stage of a project comparing how ethics review boards and researchers perceive and assess risk in online violent extremism (OVE) research. The survey presents short research proposal vignettes representing common OVE methodological approaches and asks participants to briefly assess them. The project aims to explore general patterns across the field, not to evaluate individual or institutional competence, and will inform a forthcoming best-practice report for ethics professionals.
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                Open to researchers studying online violent extremism at universities in the United Kingdom, United States, Australia, Canada, New Zealand, and Ireland. Note: researchers who completed the team&rsquo;s earlier survey in their capacity as an ethics reviewer are not eligible to participate in this one.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://soton.eu.qualtrics.com/jfe/form/SV_29lvs7ukeRfEueW"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-caption inline-block bg-[#0c7c59] text-white hover:bg-[#0a6b4d] px-4 py-2 font-semibold uppercase tracking-wide transition-colors font-sans"
                >
                  Complete the Survey →
                </a>
                <a
                  href="mailto:a.r.kingdon@soton.ac.uk"
                  className="type-caption inline-block border border-[#0c7c59] text-[#0c7c59] hover:bg-[#0c7c59] hover:text-white px-4 py-2 font-semibold uppercase tracking-wide transition-colors font-sans"
                >
                  Contact Dr Ashton Kingdon →
                </a>
              </div>
            </div>

            <div className="border border-[#e2e2dc] bg-[#f7f7f5] p-8 mt-6">
              <p className="type-label text-[#0c7c59] font-sans mb-2">Call for Papers</p>
              <h3 className="type-h3 text-[#1a1a1a] mb-2">
                18th Annual International Conference of the Society for Terrorism Research (STR): Continuity and Change in the Character of Terrorism
              </h3>
              <p className="type-small text-[#5a5a5a] font-sans mb-4">
                9–11 December 2026 &middot; Coogee Bay Hotel, Sydney, Australia &middot; Abstract submissions due 31 August 2026
              </p>
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                The Society for Terrorism Research invites submissions addressing evolving profiles, motivations, actors, tactics, ideologies, and strategies of terrorism, and their implications for counter-terrorism and prevention/countering violent extremism policy and practice. Track categories include conceptual and definitional debates, causes and consequences of terrorism, (de-)radicalisation, psychology and ideologies of terrorism, single-issue and lone-actor terrorism, cyber-terrorism, gender and race and terrorism, (pro-)state terrorism, the crime-terror nexus, warfare and terrorism, and counter-terrorism. Papers, posters, panels (4+ authors), roundtables (3+ discussants), and book talks (3+ discussants) are welcome.
              </p>
              <a
                href="https://indico.global/event/18285/abstracts/"
                target="_blank"
                rel="noopener noreferrer"
                className="type-caption inline-block bg-[#0c7c59] text-white hover:bg-[#0a6b4d] px-4 py-2 font-semibold uppercase tracking-wide transition-colors font-sans"
              >
                Submit an Abstract →
              </a>
            </div>

            <div className="border border-[#e2e2dc] bg-[#f7f7f5] p-8 mt-6">
              <p className="type-label text-[#0c7c59] font-sans mb-2">Save the Date</p>
              <h3 className="type-h3 text-[#1a1a1a] mb-2">
                Hedayah International Research Conference 2026 (RC26)
              </h3>
              <p className="type-small text-[#5a5a5a] font-sans mb-4">
                26–28 October 2026 &middot; Valletta, Malta
              </p>
              <img
                src="/images/hedayah-rc26-save-the-date.jpg"
                alt="Hedayah International Research Conference 2026 — 26-28 October 2026, Valletta, Malta"
                className="w-full max-w-md rounded mb-4"
              />
              <p className="text-[#2d2d2d] leading-relaxed mb-4">
                Hedayah, the International Centre of Excellence for Countering Extremism and Violent Extremism, invites you to save the date for its upcoming International Research Conference 2026 (RC26). Hosted by Hedayah in partnership with the International Institute for Justice and the Rule of Law (IIJ), RC26 will bring together policymakers, practitioners and researchers to exchange cutting-edge and actionable research on countering extremism and violent extremism, with the aim of strengthening collective approaches and fostering new partnerships. Conference registration details will be shared in August 2026.
              </p>
              <a
                href="mailto:events@hedayah.ae"
                className="type-caption inline-block bg-[#0c7c59] text-white hover:bg-[#0a6b4d] px-4 py-2 font-semibold uppercase tracking-wide transition-colors font-sans"
              >
                Contact events@hedayah.ae →
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-[#f7f7f5] border border-[#e2e2dc] p-6">
              <h3 className="type-label text-[#1a1a1a] mb-3 font-sans">Join the Network</h3>
              <p className="type-small text-[#5a5a5a] leading-relaxed mb-4">
                Interested in becoming an AVERT member? Learn about research and affiliate membership.
              </p>
              <Link href="/join" className="type-caption inline-block bg-[#0c7c59] text-white hover:bg-[#0a6b4d] px-4 py-2 font-semibold uppercase tracking-wide transition-colors font-sans">
                Join →
              </Link>
            </div>
            <div className="bg-[#1a1a1a] text-white p-6">
              <h3 className="type-label mb-2 font-sans">Contact Us</h3>
              <p className="type-small text-[#999999] leading-relaxed mb-3">
                For funding opportunities or collaboration enquiries:
              </p>
              <a href="mailto:adi-avert@deakin.edu.au" className="type-small text-[#0c7c59] hover:text-white font-semibold transition-colors font-sans">
                adi-avert@deakin.edu.au
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
