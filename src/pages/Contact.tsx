import { useSearchParams } from "react-router-dom";
import { contactPage } from "@/content/site";
import { PageHero } from "@/components/site/Blocks";
import { InquiryForm, resolveTopic } from "@/components/site/InquiryForm";
import { Reveal } from "@/components/site/Reveal";

const Contact = () => {
  const [params] = useSearchParams();
  return (
    <>
      <PageHero eyebrow="Contact" title={<b>{contactPage.title}</b>} lead={contactPage.intro[0]} />
      <section className="sec tight">
        <div className="wrap split">
          <Reveal>
            <p className="eyebrow">{contactPage.whoLead}</p>
            <ul className="list">
              {contactPage.who.map((w, i) => <li key={w}><i>{String(i + 1).padStart(2, "0")}</i>{w}</li>)}
            </ul>
          </Reveal>
          <Reveal>
            <InquiryForm key={params.toString()} heading={contactPage.formHeading} defaultTopic={resolveTopic(params.get("topic"))} defaultType={params.get("type") ?? ""} />
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Contact;
