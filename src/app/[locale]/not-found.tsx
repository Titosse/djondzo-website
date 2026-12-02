import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="section-space bg-white">
      <div className="container-djondzo text-center">
        <h1 className="ui-h1">Página não encontrada / Page not found</h1>
        <p className="ui-body mx-auto mt-4">
          O endereço não existe ou foi alterado. / This address does not exist or has changed.
        </p>
        <Link href="/pt" className="btn-primary mt-7">Djondzo</Link>
      </div>
    </main>
  );
}
