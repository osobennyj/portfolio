"use client";

import Link from "next/link";
import { useState } from "react";
import { exchangeLabel } from "@/entities/exchange";
import { formatApr, type SizedOpportunity } from "@/entities/funding-rate";
import { STATIC_ASSET_SLUGS } from "@/shared/config";
import { formatAbsUsd, formatCompactUsd } from "@/shared/lib/format";

const hasPage = (asset: string) => (STATIC_ASSET_SLUGS as readonly string[]).includes(asset);

function Net({ value }: { value: number }) {
  return (
    <span className={`d net ${value < 0 ? "neg" : "pos"}`}>
      <span className="s">{value < 0 ? "−" : "+"}</span>
      {formatAbsUsd(value)}
    </span>
  );
}

function AssetName({ asset }: { asset: string }) {
  return hasPage(asset) ? <Link href={`/asset/${asset}/`}>{asset}</Link> : asset;
}

/** Cards on phones, a table on large screens. Same rows, ranked by net dollars. */
export function OpportunitiesTable({ rows }: { rows: SizedOpportunity[] }) {
  // undefined: nothing touched yet, so the best row is open.
  const [picked, setPicked] = useState<string | null | undefined>(undefined);
  const open = picked === undefined ? rows[0]?.asset : picked;

  return (
    <>
      <ol className="cards">
        {rows.map((row) => (
          <li key={row.asset}>
            <button type="button" aria-expanded={open === row.asset} onClick={() => setPicked(open === row.asset ? null : row.asset)}>
              <span className="d asset">{row.asset}</span>
              <span>
                <Net value={row.netUsd} />
                <svg viewBox="0 0 20 20" aria-hidden>
                  <path d="M3.5 7l6.5 6.5L16.5 7" fill="none" stroke="currentColor" strokeWidth="3" />
                </svg>
              </span>
            </button>
            <dl className="pairs">
              <dt>
                <b>Long</b> {exchangeLabel(row.longLeg.exchange)}
              </dt>
              <dd>{formatApr(row.longLeg.fundingApr)}</dd>
              <dt>
                <b>Short</b> {exchangeLabel(row.shortLeg.exchange)}
              </dt>
              <dd>{formatApr(row.shortLeg.fundingApr)}</dd>
            </dl>
            {open === row.asset ? (
              <>
                <dl className="pairs extra">
                  <dt>Spread, APR</dt>
                  <dd>{formatApr(row.spreadApr)}</dd>
                  <dt>Funding over 8 hours</dt>
                  <dd>{formatAbsUsd(row.fundingUsd)}</dd>
                  <dt>Fees, in and out</dt>
                  <dd>{formatAbsUsd(row.feesUsd)}</dd>
                  <dt>24h volume, thinner leg</dt>
                  <dd>{formatCompactUsd(row.minVolume24hUsd)}</dd>
                  <dt>Open interest, thinner leg</dt>
                  <dd>{formatCompactUsd(row.minOpenInterestUsd)}</dd>
                </dl>
                {hasPage(row.asset) ? (
                  <p style={{ marginTop: 10, fontWeight: 700 }}>
                    <Link href={`/asset/${row.asset}/`}>7-day history of {row.asset}</Link>
                  </p>
                ) : null}
              </>
            ) : null}
          </li>
        ))}
      </ol>

      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th scope="col">Asset</th>
              <th scope="col">Long leg</th>
              <th scope="col">Short leg</th>
              <th scope="col" className="n">
                Spread, APR
              </th>
              <th scope="col" className="n">
                24h volume
              </th>
              <th scope="col" className="n">
                Funding, 8h
              </th>
              <th scope="col" className="n">
                Fees
              </th>
              <th scope="col" className="n">
                Net
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.asset}>
                <th scope="row">
                  <span className="d asset">
                    <AssetName asset={row.asset} />
                  </span>
                </th>
                <td>
                  {exchangeLabel(row.longLeg.exchange)}
                  <br />
                  {formatApr(row.longLeg.fundingApr)}
                </td>
                <td>
                  {exchangeLabel(row.shortLeg.exchange)}
                  <br />
                  {formatApr(row.shortLeg.fundingApr)}
                </td>
                <td className="n">{formatApr(row.spreadApr)}</td>
                <td className="n">{formatCompactUsd(row.minVolume24hUsd)}</td>
                <td className="n">{formatAbsUsd(row.fundingUsd)}</td>
                <td className="n">{formatAbsUsd(row.feesUsd)}</td>
                <td className="n">
                  <Net value={row.netUsd} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
