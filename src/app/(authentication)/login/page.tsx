import LoginForm from "@/app/(authentication)/login/login";
import { SearchParams } from "@/types/next";
import { getDictionary } from "@/locales/dictionary";

export default async function Page({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { callbackUrl } = searchParams;
  const dict = await getDictionary();

  const getCallbackUrl = () => {
    if (!callbackUrl) {
      return "/"; // Default redirect to home page
    }

    return callbackUrl.toString();
  };

  return (
    <div className="justify-content-center align-items-center px-5 mx-5">
      <div className="mx-5 px-5">
        <div className="mx-5 px-5">
          <div className="mx-5 px-5">
            <div>
              <h1>{dict.login.title}</h1>
              <p className="text-black-50 dark:text-gray-500">
                {dict.login.description}
              </p>

              <LoginForm callbackUrl={getCallbackUrl()} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
