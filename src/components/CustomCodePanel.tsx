import React, { useEffect, useRef } from 'react';
import { PanelProps } from '@grafana/data';
import { getTemplateSrv } from '@grafana/runtime';
import { SimpleOptions } from '../types';

interface Props extends PanelProps<SimpleOptions> {}

// Extend the Window interface for type safety
declare global {
  interface Window {
    [key: string]: any; // Allow arbitrary global variables/functions
    __customPanelState: any; // Custom state for persistence
    context: {
      data: any[];
      grafana: {
        replaceVariables: (template: string) => string;
      };
    };
  }
}

export const CustomCodePanel: React.FC<Props> = ({ options, data, width, height }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptRef = useRef<HTMLScriptElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      console.warn('Container ref is not set');
      return undefined;
    }

    try {
      // Validate and inject HTML
      if (typeof options.htmlContent !== 'string' || options.htmlContent.trim() === '') {
        console.warn('Invalid or empty HTML content');
        containerRef.current.innerHTML = '<p style="color: red;">Error: Invalid HTML content</p>';
        return undefined;
      }
      containerRef.current.innerHTML = options.htmlContent.replace(/{{data}}/g, '0');

      // Validate and inject CSS
      if (typeof options.cssContent !== 'string' || options.cssContent.trim() === '') {
        console.warn('Invalid or empty CSS content');
      } else {
        const style = document.createElement('style');
        style.textContent = options.cssContent;
        containerRef.current.appendChild(style);
      }

      // Validate and execute custom JavaScript
      if (typeof options.jsContent !== 'string' || options.jsContent.trim() === '') {
        console.warn('Invalid or empty JavaScript content');
        containerRef.current.innerHTML = '<p style="color: red;">Error: Invalid JavaScript content</p>';
        return undefined;
      }

      // Flatten query data from props.data.series
      const flattenedData = data.series
        .map(series =>
          series.fields[0].values.toArray().map((_, index) => {
            const row: { [key: string]: any } = {};
            series.fields.forEach(field => {
              row[field.name] = field.values.get(index);
            });
            return row;
          })
        )
        .flat();

      // Remove previous script to prevent re-execution
      if (scriptRef.current) {
        scriptRef.current.remove();
        scriptRef.current = null;
      }

      // Create and append new script element
      const script = document.createElement('script');
      script.textContent = `
        try {
          // Initialize custom state
          window.__customPanelState = window.__customPanelState || {};

          // Provide context with data and variable substitution
          window.context = {
            data: ${JSON.stringify(flattenedData)},
            grafana: {
              replaceVariables: ${JSON.stringify((template: string) => getTemplateSrv().replace(template))}
            }
          };

          ${options.jsContent}
        } catch (e) {
          console.error('Error in custom JavaScript:', e);
          const errorEl = document.createElement('p');
          errorEl.style.color = 'red';
          errorEl.textContent = 'JavaScript Error: ' + e.message;
          const container = document.querySelector('.container') || document.getElementById('custom-code-panel-error') || document.body;
          container.appendChild(errorEl);
        }
      `;
      containerRef.current.appendChild(script);
      scriptRef.current = script;

      // Cleanup
      return () => {
        // Remove script element
        if (scriptRef.current) {
          scriptRef.current.remove();
          scriptRef.current = null;
        }
        // Clear custom state and context
        window.__customPanelState = {};
        window.context = {
          data: [],
          grafana: {
            replaceVariables: (template: string) => '',
          },
        };
      };
    } catch (error) {
      console.error('Error in CustomCodePanel:', error);
      if (containerRef.current) {
        const errorMessage = (error instanceof Error) ? error.message : String(error);
        containerRef.current.innerHTML = `<p id="custom-code-panel-error" style="color: red;">Error: ${errorMessage}</p>`;
      }
      return undefined;
    }
  }, [options.htmlContent, options.cssContent, options.jsContent, data]);

  return <div ref={containerRef} style={{ width, height, overflow: 'auto', padding: '16px' }} />;
};
