import React from 'react';

/**
 * Generic data table. `columns` is [{ key, header, render?, width?, align? }].
 * `rows` is an array of plain objects; `rowKey` selects the React key.
 */
export default function Table({ columns, rows, rowKey = 'id', emptyLabel = 'No records yet.' }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  textAlign: col.align || 'left',
                  padding: '10px 14px',
                  color: 'var(--text-muted)',
                  fontWeight: 600,
                  fontSize: 12,
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                  borderBottom: '1px solid var(--border)',
                  width: col.width,
                  whiteSpace: 'nowrap',
                }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} style={{ padding: '32px 14px', textAlign: 'center', color: 'var(--text-muted)' }}>
                {emptyLabel}
              </td>
            </tr>
          )}
          {rows.map((row) => (
            <tr key={row[rowKey]} style={{ borderBottom: '1px solid var(--border)' }}>
              {columns.map((col) => (
                <td
                  key={col.key}
                  style={{
                    padding: '12px 14px',
                    textAlign: col.align || 'left',
                    color: 'var(--text)',
                    verticalAlign: 'middle',
                  }}
                >
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
